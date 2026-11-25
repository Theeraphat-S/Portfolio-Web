/// <reference types="vite/client" />
import React, { useEffect, useRef, useState } from "react";
import { useStoryScroll } from "../../context/useStoryScroll";
import { personalData } from "../../data";
import { EASE_OUT_EXPO } from "../../lib/motion";
import { cameraFor, facing, intensityAt, poseAt, transform } from "./camera";
import { decodeCoastline, lonLatToVec } from "./geometry";
import { createRenderer } from "./renderer";
import type { Palette, Renderer, Rgb } from "./renderer";

const LARGE = "(min-width: 64rem)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const COASTLINE_URL = "/orbital/coastline-110m.bin";
const STARS = 2400;
/**
 * Below lg: stars only. A portrait phone sees a narrow slice of the sky,
 * so it keeps every star and lifts the faint ones.
 */
const SMALL_STAR_SHARE = 1;
const SMALL_STAR_BOOST = 2;
/** Frames slower than this while scrolling step the scene down. */
const SLOW_FRAME_MS = 20;
const SAMPLE_FRAMES = 30;
const ENTRANCE_MS = 500; // --dur-slow
const LIMB_DELAY_MS = 150;
const FLASH_HALF_LIFE_MS = 180;
/**
 * Reduced motion keeps one still frame for the whole page, so it sits
 * behind every chapter; it stays at a middle-chapter level.
 */
const STILL_INTENSITY = 0.35;

const FALLBACK: Record<keyof Palette, string> = {
  ink: "#f3f6fc",
  line: "#2d3b57",
  muted: "#94a1b9",
  primary: "#5a86ff",
  signal: "#40dcff",
  void: "#060a12",
};

function readPalette(): Palette {
  const style = getComputedStyle(document.documentElement);
  const rgb = (name: keyof Palette): Rgb => {
    const raw = style.getPropertyValue(`--color-${name}`).trim();
    const hex = /^#[0-9a-f]{6}$/i.test(raw) ? raw : FALLBACK[name];
    return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as Rgb;
  };
  return {
    ink: rgb("ink"),
    line: rgb("line"),
    muted: rgb("muted"),
    primary: rgb("primary"),
    signal: rgb("signal"),
    void: rgb("void"),
  };
}

/** The motion token's cubic-bezier, solved for y at progress x. */
function easeOut(x: number): number {
  const [x1, y1, x2, y2] = EASE_OUT_EXPO;
  const t0 = Math.min(Math.max(x, 0), 1);
  let t = t0;
  for (let i = 0; i < 8; i++) {
    const cx = 3 * (1 - t) ** 2 * t * x1 + 3 * (1 - t) * t * t * x2 + t ** 3;
    const dx =
      3 * (1 - t) ** 2 * x1 +
      6 * (1 - t) * t * (x2 - x1) +
      3 * t * t * (1 - x2);
    if (Math.abs(dx) < 1e-6) break;
    t = Math.min(Math.max(t - (cx - t0) / dx, 0), 1);
  }
  return 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t * t * y2 + t ** 3;
}

const { homeCity } = personalData;
const PIN = lonLatToVec(homeCity.lon, homeCity.lat);
const PIN_LABEL = `${homeCity.code} · ${homeCity.lat.toFixed(2)}°N ${homeCity.lon.toFixed(2)}°E`;

/**
 * The Orbital Backdrop scene: stars and a hairline Earth whose camera
 * follows Story Position. Still when the page is still; it renders only
 * when the story moves, the window resizes or the entrance plays.
 */
const OrbitalScene: React.FC = () => {
  const { position } = useStoryScroll();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const labelNode = labelRef.current;
    if (!canvas || !labelNode) return;
    const label: HTMLSpanElement = labelNode;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: true,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    const created = gl && createRenderer(gl, readPalette(), STARS);
    if (!created) {
      // No WebGL: no canvas, and the page looks as it does without one.
      canvas.hidden = true;
      return;
    }
    const renderer: Renderer = created;

    const large = window.matchMedia(LARGE);
    const reduced = window.matchMedia(REDUCED);
    let raf = 0;
    let frames = 0;
    let startedAt = -1;
    let lastFrame = 0;
    let lastEarth = -1;
    let flash = 0;
    let scrolled = false;
    let samples: number[] = [];
    // 0: full, 1: half the stars at DPR 1, 2: frozen still.
    let level = 0;
    let frozenAt = 0;
    let coastRequested = false;
    let width = 1;
    let height = 1;

    const request = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      const dpr = level >= 1 ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      renderer.resize(width, height, dpr);
      request();
    };

    const loadCoastline = () => {
      if (coastRequested || !large.matches) return;
      coastRequested = true;
      fetch(COASTLINE_URL)
        .then((response) => {
          if (!response.ok) throw new Error(String(response.status));
          return response.arrayBuffer();
        })
        .then((data) => {
          renderer.setCoastline(decodeCoastline(data));
          request();
        })
        .catch(() => {
          // Earth stays a graticule; nothing else depends on the coastline.
        });
    };

    const stepDown = () => {
      level += 1;
      samples = [];
      if (level === 1) resize();
      if (level >= 2) frozenAt = position.get();
    };

    function frame(now: number) {
      raf = 0;
      frames += 1;
      const still = reduced.matches;
      if (startedAt < 0) startedAt = now;
      const elapsed = still ? Infinity : now - startedAt;
      const starsIn = easeOut(elapsed / ENTRANCE_MS);
      const limbIn = easeOut((elapsed - LIMB_DELAY_MS) / ENTRANCE_MS);

      const p = still ? 0 : level >= 2 ? frozenAt : position.get();
      const pose = poseAt(p);
      const intensity = still ? STILL_INTENSITY : intensityAt(p);
      const earth = large.matches && pose.earth > 0;

      // Cyan catches the lit limb only while Earth comes into view.
      const dt = lastFrame ? Math.min(now - lastFrame, 100) : 16;
      if (!still && lastEarth >= 0 && pose.earth > lastEarth) {
        flash = Math.min(1, flash + (pose.earth - lastEarth) * 2.5);
      } else {
        flash *= 0.5 ** (dt / FLASH_HALF_LIFE_MS);
        if (flash < 0.01) flash = 0;
      }
      lastEarth = pose.earth;

      // The pin and its label belong to Contact.
      const contact = Math.min(Math.max((p - 4.8) / 0.5, 0), 1);
      const camera = cameraFor(pose, width / height);
      renderer.render({
        camera,
        starAlpha: intensity * starsIn,
        lineAlpha: intensity * limbIn,
        limbDraw: limbIn,
        flash,
        earth,
        starShare:
          (large.matches ? 1 : SMALL_STAR_SHARE) * (level >= 1 ? 0.5 : 1),
        starBoost: large.matches ? 1 : SMALL_STAR_BOOST,
        pin: contact > 0 ? PIN : null,
        pinAlpha: contact * intensity * limbIn,
      });

      // The data label rides beside the pin.
      let labelOpacity = 0;
      if (earth && contact > 0) {
        const world = transform(camera.model, PIN);
        const face = facing([world[0], world[1], world[2]], camera.eye);
        const clip = transform(camera.viewProjection, [
          world[0],
          world[1],
          world[2],
        ]);
        labelOpacity =
          Math.min(Math.max(face / 0.12, 0), 1) * contact * intensity * limbIn;
        if (clip[3] > 0.05 && labelOpacity > 0) {
          const x = (clip[0] / clip[3] / 2 + 0.5) * width;
          const y = (0.5 - clip[1] / clip[3] / 2) * height;
          label.style.transform = `translate(${(x + 14).toFixed(1)}px, ${y.toFixed(1)}px) translateY(-50%)`;
        } else {
          labelOpacity = 0;
        }
      }
      label.style.opacity = labelOpacity.toFixed(3);

      // Only frames that scrolling drove, back to back, count toward speed.
      if (
        scrolled &&
        !still &&
        level < 2 &&
        elapsed > ENTRANCE_MS + LIMB_DELAY_MS
      ) {
        if (lastFrame && now - lastFrame < 250) samples.push(now - lastFrame);
        if (samples.length >= SAMPLE_FRAMES) {
          const mean =
            samples.reduce((sum, ms) => sum + ms, 0) / samples.length;
          samples = [];
          if (mean > SLOW_FRAME_MS) stepDown();
        }
      }
      scrolled = false;
      lastFrame = now;

      if (starsIn < 1 || limbIn < 1 || flash > 0) request();
    }

    const onScroll = () => {
      if (reduced.matches || level >= 2) return;
      scrolled = true;
      request();
    };
    const onLarge = () => {
      loadCoastline();
      request();
    };
    const onLost = () => setFailed(true);

    const unsubscribe = position.on("change", onScroll);
    window.addEventListener("resize", resize);
    large.addEventListener("change", onLarge);
    reduced.addEventListener("change", request);
    canvas.addEventListener("webglcontextlost", onLost);

    if (import.meta.env.DEV) {
      (window as Window & { __orbital?: object }).__orbital = {
        level: () => level,
        frames: () => frames,
        stepDown: () => {
          stepDown();
          request();
        },
      };
    }

    resize();
    loadCoastline();

    return () => {
      cancelAnimationFrame(raf);
      unsubscribe();
      window.removeEventListener("resize", resize);
      large.removeEventListener("change", onLarge);
      reduced.removeEventListener("change", request);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, [position]);

  if (failed) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <span
        ref={labelRef}
        className="absolute left-0 top-0 hidden lg:block font-mono text-xs text-muted whitespace-nowrap will-change-transform"
        style={{ opacity: 0 }}
      >
        {PIN_LABEL}
      </span>
    </div>
  );
};

export default OrbitalScene;
