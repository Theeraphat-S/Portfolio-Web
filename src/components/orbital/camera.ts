/**
 * The camera's one orbital pass, driven by Story Position (0–6, one unit
 * per chapter). Poses are tuned at 1440×900; screen offsets are in units
 * of the viewport height, so the scene keeps its place on wider screens.
 */
import type { Vec3 } from "./geometry";

export interface Pose {
  /** Earth's direction from the view axis: right of center, degrees. */
  az: number;
  /** Earth's direction from the view axis: below center, degrees. */
  el: number;
  /** Camera distance from Earth's center, in Earth radii. */
  dist: number;
  /** Camera orbit around Earth's axis, degrees; drifts the stars. */
  orbit: number;
  /** The point on Earth that faces the camera. */
  lat: number;
  lon: number;
  /** Screen angle of the lit side of the limb, degrees from +x, counterclockwise. */
  lit: number;
  /** 0 when Earth is fully out of view, so it is not drawn. */
  earth: number;
}

type Key = [position: number, pose: Pose];

const HERO: Pose = {
  az: 37.5,
  el: 37.5,
  dist: 1.85,
  orbit: 0,
  lat: -10,
  lon: 80,
  lit: 60,
  earth: 1,
};
const DEEP: Pose = {
  az: 30,
  el: 60,
  dist: 3.2,
  orbit: 8,
  lat: -12,
  lon: 88,
  lit: 60,
  earth: 0,
};
// Chiang Mai's pin lands near (1120, 570) at the end of the page.
const CONTACT: Pose = {
  az: 22.5,
  el: 20,
  dist: 2.85,
  orbit: 45,
  lat: -15,
  lon: 105,
  lit: 70,
  earth: 1,
};

// Earth never reaches past 90° from the view axis, so no part of it ends
// up behind the camera: angle to Earth's center plus its radius stays < 86°.
const KEYS: Key[] = [
  [0, HERO],
  [0.2, HERO],
  [1.3, DEEP],
  [4.6, { ...DEEP, orbit: 38, lon: 100 }],
  [5.3, CONTACT],
  [6, CONTACT],
];

/** Scene intensity per chapter (Intro … Contact), held mid-chapter. */
const INTENSITY = [1, 0.5, 0.15, 0.35, 0.3, 1];
const BLEND = 0.2;

const smooth = (t: number) => t * t * (3 - 2 * t);

export function poseAt(position: number): Pose {
  const p = Math.min(Math.max(position, KEYS[0][0]), KEYS[KEYS.length - 1][0]);
  let i = 0;
  while (i < KEYS.length - 2 && p > KEYS[i + 1][0]) i++;
  const [p0, a] = KEYS[i];
  const [p1, b] = KEYS[i + 1];
  const t = smooth(p1 > p0 ? (p - p0) / (p1 - p0) : 0);
  const out = { ...a };
  for (const key of Object.keys(a) as (keyof Pose)[]) {
    out[key] = a[key] + (b[key] - a[key]) * t;
  }
  return out;
}

export function intensityAt(position: number): number {
  const last = INTENSITY.length - 1;
  for (let i = 0; i <= last; i++) {
    const end = i + 1 - BLEND;
    if (position <= end || i === last) {
      const start = i + BLEND;
      if (i === 0 || position >= start) return INTENSITY[i];
      // Blend from the previous chapter's value across the boundary.
      const t = (position - (i - BLEND)) / (2 * BLEND);
      return INTENSITY[i - 1] + (INTENSITY[i] - INTENSITY[i - 1]) * smooth(t);
    }
  }
  return INTENSITY[last];
}

/* ---- Column-major 4×4 matrices, just what the scene needs ---- */

export type Mat4 = Float32Array;

export function multiply(a: Mat4, b: Mat4): Mat4 {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += a[k * 4 + r] * b[c * 4 + k];
      out[c * 4 + r] = sum;
    }
  }
  return out;
}

function rotateX(rad: number): Mat4 {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]);
}

function rotateY(rad: number): Mat4 {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
}

function perspective(fovY: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovY / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (far + near) * nf,
    -1,
    0,
    0,
    2 * far * near * nf,
    0,
  ]);
}

export function transform(
  m: Mat4,
  [x, y, z]: Vec3,
): [number, number, number, number] {
  return [
    m[0] * x + m[4] * y + m[8] * z + m[12],
    m[1] * x + m[5] * y + m[9] * z + m[13],
    m[2] * x + m[6] * y + m[10] * z + m[14],
    m[3] * x + m[7] * y + m[11] * z + m[15],
  ];
}

const normalize = ([x, y, z]: Vec3): Vec3 => {
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
};
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

const FOV_Y = (40 * Math.PI) / 180;
const DEG = Math.PI / 180;

export interface CameraFrame {
  viewProjection: Mat4;
  model: Mat4;
  /** Camera position in world space (Earth sits at the origin). */
  eye: Vec3;
  limb: { center: Vec3; u: Vec3; v: Vec3; radius: number };
}

export function cameraFor(pose: Pose, aspect: number): CameraFrame {
  const o = pose.orbit * DEG;
  const forward: Vec3 = [Math.sin(o), 0, Math.cos(o)];
  const eye: Vec3 = [forward[0] * pose.dist, 0, forward[2] * pose.dist];

  // Look at Earth, then turn so Earth lands at (az, el) in the view.
  const look = multiply(rotateY(-o), translation(eye));
  const e: Vec3 = [
    Math.cos(pose.el * DEG) * Math.sin(pose.az * DEG),
    -Math.sin(pose.el * DEG),
    -Math.cos(pose.el * DEG) * Math.cos(pose.az * DEG),
  ];
  const beta = -Math.asin(e[0]);
  const alpha = Math.asin(e[1] / Math.cos(beta));
  const view = multiply(multiply(rotateX(alpha), rotateY(beta)), look);
  const viewProjection = multiply(perspective(FOV_Y, aspect, 0.05, 300), view);

  const model = multiply(
    rotateY(o),
    multiply(rotateX(pose.lat * DEG), rotateY(-pose.lon * DEG)),
  );

  // Silhouette circle: points p on the sphere with p · eye = 1. Its basis
  // starts on the lit side, so the ring draws in from the light.
  const right: Vec3 = [view[0], view[4], view[8]];
  const up: Vec3 = [view[1], view[5], view[9]];
  const lit: Vec3 = [
    right[0] * Math.cos(pose.lit * DEG) + up[0] * Math.sin(pose.lit * DEG),
    right[1] * Math.cos(pose.lit * DEG) + up[1] * Math.sin(pose.lit * DEG),
    right[2] * Math.cos(pose.lit * DEG) + up[2] * Math.sin(pose.lit * DEG),
  ];
  const along = dot(lit, forward);
  const u = normalize([
    lit[0] - along * forward[0],
    lit[1] - along * forward[1],
    lit[2] - along * forward[2],
  ]);
  const v = cross(forward, u);
  const inv = 1 / pose.dist;
  return {
    viewProjection,
    model,
    eye,
    limb: {
      center: [forward[0] * inv, forward[1] * inv, forward[2] * inv],
      u,
      v,
      radius: Math.sqrt(1 - inv * inv),
    },
  };
}

function translation([x, y, z]: Vec3): Mat4 {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -x, -y, -z, 1]);
}

/** How squarely a point on the unit sphere faces the camera (≤ 0: hidden). */
export function facing(point: Vec3, eye: Vec3): number {
  const toEye: Vec3 = [eye[0] - point[0], eye[1] - point[1], eye[2] - point[2]];
  return (dot(point, eye) - 1) / Math.hypot(...toEye);
}
