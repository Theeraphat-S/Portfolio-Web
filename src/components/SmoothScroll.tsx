import React, { useEffect } from "react";
import Lenis from "lenis";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

interface SmoothScrollProps {
  children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    let animationFrameId: number;

    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    // Read through getLenis() by programmatic scrolls and dialogs.
    window.__lenis = lenis;

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // `strict` makes any stray `motion.*` component throw, keeping the full
  // renderer out of the bundle; every component must use `m.*` instead.
  // domAnimation is bundled synchronously: sections start at opacity 0, so
  // loading features async would leave content hidden until a chunk arrives.
  // It has no `layout`/drag support; switch to domMax if those are needed.
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
};
