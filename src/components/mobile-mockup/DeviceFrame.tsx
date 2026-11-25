import React from "react";
import { m } from "motion/react";
import { BEAT_COMMIT } from "../../lib/motion";

export type StatusBarTone = "dark" | "light";

/** One beat commit: `key` changes per commit, `direction` follows the
 * scroll (1 = to a later beat, -1 = back to an earlier one). */
export interface BeatSignal {
  key: number;
  direction: 1 | -1;
}

interface DeviceFrameProps {
  children: React.ReactNode;
  /** Icon colour for the status bar; "dark" for apps with a light top bar. */
  tone?: StatusBarTone;
  /** Shows the Wi-Fi glyph as disconnected. */
  offline?: boolean;
  /** Accessible name for the screen region. */
  label: string;
  /** id of the screen region, referenced by the project tabs. */
  screenId?: string;
  /** Plays the beat-commit sweep; null (or reduced motion upstream)
   * leaves the frame still. */
  signal?: BeatSignal | null;
}

/**
 * Android handset shell (Pixel-class proportions, 9:19.5) for the Flutter
 * demos. The status bar and gesture pill are drawn over the app, so each
 * screen pads its own top bar by SAFE_TOP and its bottom bar by SAFE_BOTTOM,
 * the same way a Flutter app extends under the system bars.
 */
export const DeviceFrame: React.FC<DeviceFrameProps> = ({
  children,
  tone = "dark",
  offline = false,
  label,
  screenId,
  signal = null,
}) => {
  const ink =
    tone === "dark"
      ? "var(--color-status-ink-dark)"
      : "var(--color-status-ink-light)";

  return (
    <div className="relative w-full max-w-[318px] mx-auto">
      {/* Hardware keys sit on the right edge, like a Pixel. */}
      <span aria-hidden="true" className={`${HARDWARE_KEY} top-[19%] h-[9%]`} />
      <span
        aria-hidden="true"
        className={`${HARDWARE_KEY} top-[32%] h-[15%]`}
      />

      {/* Aluminium band, then the black glass bezel. */}
      <div className="relative rounded-[46px] p-[3px] bg-[linear-gradient(145deg,var(--color-metal-hi)_0%,var(--color-metal)_22%,var(--color-metal-lo)_50%,var(--color-metal)_78%,var(--color-metal-hi)_100%)] shadow-device">
        {/* Beat commit, part 1: the band catches a cyan edge light that
            rises and fades on the commit clock. Opacity only. */}
        {signal && (
          <m.span
            key={`edge-${signal.key}`}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[47px] ring-1 ring-signal/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ ...BEAT_COMMIT, times: [0, 0.3, 1] }}
          />
        )}
        <div className="relative rounded-[43px] bg-black p-[9px]">
          <div
            id={screenId}
            data-app-screen
            role="region"
            aria-label={label}
            className="relative isolate aspect-[9/19.5] w-full overflow-hidden rounded-[34px] bg-white"
            // The site theme tints `white`; app screens need true white.
            style={
              {
                "--color-white": "var(--color-true-white)",
              } as React.CSSProperties
            }
          >
            {children}

            {/* Beat commit, part 2: one signal line crosses the screen in
                the scroll's direction, drawing the new state in. The band
                is screen-sized with the line on its leading edge, so the
                move is a single translate the screen clips. */}
            {signal && (
              <m.span
                key={`sweep-${signal.key}`}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 z-30 ${
                  signal.direction === 1
                    ? "bg-[linear-gradient(to_bottom,transparent_78%,color-mix(in_oklab,var(--color-signal)_22%,transparent)_99%,var(--color-signal)_100%)]"
                    : "bg-[linear-gradient(to_top,transparent_78%,color-mix(in_oklab,var(--color-signal)_22%,transparent)_99%,var(--color-signal)_100%)]"
                }`}
                initial={{
                  y: signal.direction === 1 ? "-100%" : "100%",
                  opacity: 1,
                }}
                animate={{ y: "0%", opacity: [1, 1, 0] }}
                transition={{
                  y: BEAT_COMMIT,
                  opacity: { ...BEAT_COMMIT, times: [0, 0.75, 1] },
                }}
              />
            )}

            {/* System status bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-8 items-center justify-between px-6 text-xs font-medium tabular-nums"
              style={{ color: ink }}
            >
              <span className="font-sans">9:41</span>
              <span className="flex items-center gap-1">
                <SignalGlyph />
                {offline ? <WifiOffGlyph /> : <WifiGlyph />}
                <BatteryGlyph />
              </span>
            </div>

            {/* Punch-hole camera */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[9px] z-30 h-[13px] w-[13px] -translate-x-1/2 rounded-full bg-device-glass ring-1 ring-white/10"
            />

            {/* Gesture navigation pill */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[6px] left-1/2 z-20 h-[4px] w-[34%] -translate-x-1/2 rounded-full"
              style={{ backgroundColor: ink, opacity: 0.85 }}
            />

            {/* Faint glass reflection */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 rounded-[34px] bg-[linear-gradient(115deg,color-mix(in_oklab,var(--color-true-white)_7%,transparent)_0%,transparent_32%)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/** Top padding that clears the status bar. */
export const SAFE_TOP = "pt-8";
/** Bottom padding that clears the gesture pill. */
export const SAFE_BOTTOM = "pb-4";

const HARDWARE_KEY =
  "absolute -right-[3px] w-[3px] rounded-r-sm bg-gradient-to-b from-device-key via-device-key-hi to-device-key";

// Status-bar glyphs paint in currentColor, the status bar's ink.
const SignalGlyph: React.FC = () => (
  <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true">
    <path d="M12 0.5 L12 9.5 L1 9.5 Z" fill="currentColor" />
  </svg>
);

const WIFI_FAN =
  "M6.5 9.6 L0.4 2.9 C2 1.4 4.1 0.5 6.5 0.5 C8.9 0.5 11 1.4 12.6 2.9 Z";

const WifiGlyph: React.FC = () => (
  <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true">
    <path d={WIFI_FAN} fill="currentColor" />
  </svg>
);

const WifiOffGlyph: React.FC = () => (
  <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true">
    <path d={WIFI_FAN} fill="currentColor" opacity="0.3" />
    <path
      d="M1.5 0.8 L11.5 9.2"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

const BatteryGlyph: React.FC = () => (
  <svg width="9" height="13" viewBox="0 0 9 13" aria-hidden="true">
    <rect
      x="2.75"
      y="0"
      width="3.5"
      height="1.6"
      rx="0.5"
      fill="currentColor"
    />
    <rect
      x="0.6"
      y="1.6"
      width="7.8"
      height="10.8"
      rx="1.6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    <rect x="2" y="4" width="5" height="7" rx="0.6" fill="currentColor" />
  </svg>
);
