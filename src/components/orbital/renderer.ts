/// <reference types="vite/client" />
/**
 * Hand-written WebGL for the Orbital Backdrop: one program for points
 * (stars, the pin), one for lines (graticule, coastline, Earth's body)
 * and one for the limb, a constant-width ring built on the GPU.
 * Output is premultiplied, over a transparent canvas.
 */
import { buildGraticule, buildLimb, buildSphere, buildStars } from "./geometry";
import type { Vec3 } from "./geometry";
import type { CameraFrame } from "./camera";

export type Rgb = [number, number, number];

export interface Palette {
  ink: Rgb;
  line: Rgb;
  muted: Rgb;
  primary: Rgb;
  signal: Rgb;
  void: Rgb;
}

export interface FrameInput {
  camera: CameraFrame;
  /** Chapter intensity times the entrance fade, for stars. */
  starAlpha: number;
  /** Chapter intensity times the entrance fade, for Earth's lines. */
  lineAlpha: number;
  /** How far the limb has drawn in, 0–1. */
  limbDraw: number;
  /** Cyan catch on the lit side, 0–1. */
  flash: number;
  /** Whether Earth is drawn at all. */
  earth: boolean;
  /** Share of the stars drawn (1, or 0.5 when degraded). */
  starShare: number;
  /** Lifts faint stars on small screens; no star passes 50% opacity. */
  starBoost: number;
  /** Model-space pin position, or null for none. */
  pin: Vec3 | null;
  pinAlpha: number;
}

const POINT_VS = `
attribute vec3 aPos;
attribute float aSize;
attribute float aAlpha;
uniform mat4 uViewProjection;
uniform mat4 uModel;
uniform vec3 uEye;
uniform float uDpr;
uniform mediump float uPin;
uniform float uBoost;
varying float vAlpha;
void main() {
  vec4 world = uModel * vec4(aPos, 1.0);
  vec4 clip = uViewProjection * world;
  float face = 1.0;
  if (uPin > 0.5) {
    vec3 n = world.xyz;
    face = smoothstep(0.0, 0.12, (dot(n, uEye) - 1.0) / length(uEye - n));
  }
  vAlpha = (uPin > 0.5 ? aAlpha : min(aAlpha * uBoost, 0.5)) * face;
  gl_Position = clip.w > 0.05 ? clip : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = aSize * uDpr;
}`;

const POINT_FS = `
precision mediump float;
uniform vec3 uColor;
uniform float uAlpha;
uniform mediump float uPin;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord * 2.0 - 1.0;
  float r = length(c);
  float a;
  if (uPin > 0.5) {
    // A dot inside a thin ring.
    a = max(step(r, 0.3), step(0.8, r) * step(r, 1.0));
  } else {
    a = 1.0 - smoothstep(0.7, 1.0, r);
  }
  a *= vAlpha * uAlpha;
  gl_FragColor = vec4(uColor * a, a);
}`;

const LINE_VS = `
attribute vec3 aPos;
uniform mat4 uViewProjection;
uniform mat4 uModel;
uniform vec3 uEye;
uniform float uCull;
varying float vFace;
void main() {
  vec3 n = (uModel * vec4(aPos, 1.0)).xyz;
  vFace = uCull > 0.5
    ? smoothstep(0.0, 0.2, (dot(n, uEye) - 1.0) / length(uEye - n))
    : 1.0;
  vec4 clip = uViewProjection * vec4(n, 1.0);
  gl_Position = clip.w > 0.05 ? clip : vec4(2.0, 2.0, 2.0, 1.0);
}`;

const LINE_FS = `
precision mediump float;
uniform vec3 uColor;
uniform float uAlpha;
varying float vFace;
void main() {
  float a = uAlpha * vFace;
  gl_FragColor = vec4(uColor * a, a);
}`;

const LIMB_VS = `
attribute vec2 aRing;
uniform mat4 uViewProjection;
uniform vec3 uCenter;
uniform vec3 uU;
uniform vec3 uV;
uniform float uRadius;
uniform vec2 uViewport;
uniform mediump float uHalfWidth;
varying float vAngle;
varying float vT;
varying float vDist;
void main() {
  float theta = (aRing.x - 0.5) * 6.2831853;
  vec3 radial = cos(theta) * uU + sin(theta) * uV;
  vec3 p = uCenter + uRadius * radial;
  vec4 clip = uViewProjection * vec4(p, 1.0);
  vec4 ahead = uViewProjection * vec4(p + radial * 0.01, 1.0);
  vec2 s0 = clip.xy / clip.w * uViewport;
  vec2 s1 = ahead.xy / ahead.w * uViewport;
  vec2 normal = normalize(s1 - s0);
  float extent = uHalfWidth + 1.0;
  clip.xy += normal * aRing.y * extent / uViewport * clip.w;
  vAngle = theta;
  vT = abs(aRing.x - 0.5) * 2.0;
  vDist = aRing.y * extent;
  gl_Position = clip.w > 0.05 ? clip : vec4(2.0, 2.0, 2.0, 1.0);
}`;

const LIMB_FS = `
precision mediump float;
uniform vec3 uLine;
uniform vec3 uPrimary;
uniform vec3 uSignal;
uniform float uAlpha;
uniform float uDraw;
uniform float uFlash;
uniform mediump float uHalfWidth;
varying float vAngle;
varying float vT;
varying float vDist;
void main() {
  if (vT > uDraw) discard;
  float lit = smoothstep(-0.2, 0.85, cos(vAngle));
  vec3 color = mix(uLine, uPrimary, lit);
  color = mix(color, uSignal, uFlash * lit);
  float edge = clamp(uHalfWidth + 0.5 - abs(vDist), 0.0, 1.0);
  float a = edge * uAlpha;
  gl_FragColor = vec4(color * a, a);
}`;

function compile(gl: WebGLRenderingContext, vs: string, fs: string) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) {
      console.warn("[orbital]", gl.getProgramInfoLog(program));
      for (const shader of gl.getAttachedShaders(program) ?? []) {
        console.warn("[orbital]", gl.getShaderInfoLog(shader));
      }
    }
    return null;
  }
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  const u = (name: string) => {
    if (!uniforms.has(name)) {
      uniforms.set(name, gl.getUniformLocation(program, name));
    }
    return uniforms.get(name) ?? null;
  };
  return {
    program,
    u,
    a: (name: string) => gl.getAttribLocation(program, name),
  };
}

function buffer(gl: WebGLRenderingContext, data: Float32Array) {
  const b = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  return b;
}

export interface Renderer {
  resize: (width: number, height: number, dpr: number) => void;
  setCoastline: (segments: Float32Array) => void;
  render: (input: FrameInput) => void;
}

export function createRenderer(
  gl: WebGLRenderingContext,
  palette: Palette,
  starCount: number,
): Renderer | null {
  const points = compile(gl, POINT_VS, POINT_FS);
  const lines = compile(gl, LINE_VS, LINE_FS);
  const limb = compile(gl, LIMB_VS, LIMB_FS);
  if (!points || !lines || !limb) return null;

  const stars = buffer(gl, buildStars(starCount));
  const graticule = buildGraticule();
  const graticuleBuffer = buffer(gl, graticule);
  const sphere = buildSphere();
  const sphereBuffer = buffer(gl, sphere);
  const ring = buildLimb();
  const ringBuffer = buffer(gl, ring);
  const pinBuffer = gl.createBuffer();
  let coast: { buffer: WebGLBuffer | null; count: number } | null = null;

  let width = 1;
  let height = 1;
  let dpr = 1;

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const identity = new Float32Array([
    1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
  ]);

  const drawLines = (
    target: WebGLBuffer | null,
    count: number,
    mode: number,
    color: Rgb,
    alpha: number,
    cull: boolean,
  ) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, target);
    const pos = lines.a("aPos");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 3, gl.FLOAT, false, 0, 0);
    gl.uniform3fv(lines.u("uColor"), color);
    gl.uniform1f(lines.u("uAlpha"), alpha);
    gl.uniform1f(lines.u("uCull"), cull ? 1 : 0);
    gl.drawArrays(mode, 0, count);
    gl.disableVertexAttribArray(pos);
  };

  return {
    resize(w, h, ratio) {
      width = w;
      height = h;
      dpr = ratio;
      const canvas = gl.canvas as HTMLCanvasElement;
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },

    setCoastline(segments) {
      coast = { buffer: buffer(gl, segments), count: segments.length / 3 };
    },

    render(input) {
      const { camera } = input;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      // Stars, in world space.
      gl.useProgram(points.program);
      gl.uniformMatrix4fv(
        points.u("uViewProjection"),
        false,
        camera.viewProjection,
      );
      gl.uniformMatrix4fv(points.u("uModel"), false, identity);
      gl.uniform3fv(points.u("uEye"), camera.eye);
      gl.uniform1f(points.u("uDpr"), dpr);
      gl.uniform1f(points.u("uPin"), 0);
      gl.uniform1f(points.u("uBoost"), input.starBoost);
      gl.uniform3fv(points.u("uColor"), palette.ink);
      gl.uniform1f(points.u("uAlpha"), input.starAlpha);
      const pos = points.a("aPos");
      const size = points.a("aSize");
      const alpha = points.a("aAlpha");
      gl.bindBuffer(gl.ARRAY_BUFFER, stars);
      for (const attr of [pos, size, alpha]) gl.enableVertexAttribArray(attr);
      gl.vertexAttribPointer(pos, 3, gl.FLOAT, false, 20, 0);
      gl.vertexAttribPointer(size, 1, gl.FLOAT, false, 20, 12);
      gl.vertexAttribPointer(alpha, 1, gl.FLOAT, false, 20, 16);
      if (input.starAlpha > 0) {
        gl.drawArrays(gl.POINTS, 0, Math.floor(starCount * input.starShare));
      }

      if (input.earth) {
        // The body hides the stars behind it; then the lines on its face.
        gl.useProgram(lines.program);
        gl.uniformMatrix4fv(
          lines.u("uViewProjection"),
          false,
          camera.viewProjection,
        );
        gl.uniformMatrix4fv(lines.u("uModel"), false, camera.model);
        gl.uniform3fv(lines.u("uEye"), camera.eye);
        drawLines(
          sphereBuffer,
          sphere.length / 3,
          gl.TRIANGLES,
          palette.void,
          1,
          false,
        );
        // Thin lines read fainter at high DPR; lift them a little there.
        const thin = dpr >= 1.5 ? 1.35 : 1;
        drawLines(
          graticuleBuffer,
          graticule.length / 3,
          gl.LINES,
          palette.line,
          0.55 * input.lineAlpha * thin,
          true,
        );
        if (coast) {
          drawLines(
            coast.buffer,
            coast.count,
            gl.LINES,
            palette.muted,
            0.36 * input.lineAlpha * thin,
            true,
          );
        }

        gl.useProgram(limb.program);
        gl.uniformMatrix4fv(
          limb.u("uViewProjection"),
          false,
          camera.viewProjection,
        );
        gl.uniform3fv(limb.u("uCenter"), camera.limb.center);
        gl.uniform3fv(limb.u("uU"), camera.limb.u);
        gl.uniform3fv(limb.u("uV"), camera.limb.v);
        gl.uniform1f(limb.u("uRadius"), camera.limb.radius);
        gl.uniform2f(
          limb.u("uViewport"),
          (width * dpr) / 2,
          (height * dpr) / 2,
        );
        gl.uniform1f(limb.u("uHalfWidth"), 0.6 * dpr);
        gl.uniform3fv(limb.u("uLine"), palette.line);
        gl.uniform3fv(limb.u("uPrimary"), palette.primary);
        gl.uniform3fv(limb.u("uSignal"), palette.signal);
        gl.uniform1f(limb.u("uAlpha"), input.lineAlpha);
        gl.uniform1f(limb.u("uDraw"), input.limbDraw);
        gl.uniform1f(limb.u("uFlash"), input.flash);
        const ringAttr = limb.a("aRing");
        gl.bindBuffer(gl.ARRAY_BUFFER, ringBuffer);
        gl.enableVertexAttribArray(ringAttr);
        gl.vertexAttribPointer(ringAttr, 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, ring.length / 2);
        gl.disableVertexAttribArray(ringAttr);

        if (input.pin) {
          gl.useProgram(points.program);
          gl.uniformMatrix4fv(points.u("uModel"), false, camera.model);
          gl.uniform1f(points.u("uPin"), 1);
          const color: Rgb = [0, 1, 2].map(
            (i) =>
              palette.primary[i] +
              (palette.signal[i] - palette.primary[i]) * input.flash,
          ) as Rgb;
          gl.uniform3fv(points.u("uColor"), color);
          gl.uniform1f(points.u("uAlpha"), input.pinAlpha);
          gl.bindBuffer(gl.ARRAY_BUFFER, pinBuffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([...input.pin, 11, 1]),
            gl.DYNAMIC_DRAW,
          );
          for (const attr of [pos, size, alpha])
            gl.enableVertexAttribArray(attr);
          gl.vertexAttribPointer(pos, 3, gl.FLOAT, false, 20, 0);
          gl.vertexAttribPointer(size, 1, gl.FLOAT, false, 20, 12);
          gl.vertexAttribPointer(alpha, 1, gl.FLOAT, false, 20, 16);
          gl.drawArrays(gl.POINTS, 0, 1);
        }
      }
      for (const attr of [pos, size, alpha]) gl.disableVertexAttribArray(attr);
    },
  };
}
