import React from "react";
import { m, useReducedMotion } from "motion/react";
import { useLanguage } from "../../../context/LanguageContext";
import { CHAPTER_OFFSET, scrollToElement } from "../../../lib/lenis";
import { EASE_OUT_EXPO } from "../../../lib/motion";
import { portfolioData } from "../../../data";
import { BilingualStack } from "../../BilingualStack";

/** Seconds before the first row resolves, and between rows. */
const LEAD_IN = 0.35;
const ROW_GAP = 0.22;

/**
 * The hero's proof: each flagship project as the BLoC transition at its
 * core, event on the left, the state it resolves to on the right, and the
 * outcome in plain words. On load the rows resolve one after another, the
 * page's one orchestrated moment; under reduced motion they render settled.
 */
export const TransitionLedger: React.FC = () => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const projects = portfolioData.projects.filter((p) => p.heroTransition);

  return (
    <ul
      aria-label={t("ผลงานที่ส่งมอบ", "Shipped work")}
      className="border-y border-line divide-y divide-line"
    >
      {projects.map((project, i) => {
        const { event, state } = project.heroTransition!;
        const delay = LEAD_IN + i * ROW_GAP;
        return (
          <li key={project.id}>
            <a
              href={`#case-${project.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToElement(`case-${project.id}`, CHAPTER_OFFSET);
              }}
              className="group grid grid-cols-1 gap-y-1.5 py-3.5 sm:py-4 lg:py-3 lg:grid-cols-[8.5rem_26rem_minmax(0,1fr)] lg:items-baseline lg:gap-x-8 rounded-sm"
            >
              <span className="text-sm font-medium text-white">
                {project.shortName ?? project.titleEn}
              </span>

              <span className="flex min-w-0 items-center gap-2.5 font-mono text-[11px] sm:text-[13px] leading-normal">
                <span className="shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-200">
                  {event}
                </span>
                <span
                  aria-hidden="true"
                  className="relative h-px min-w-6 flex-1 self-center"
                >
                  <m.span
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.55, delay, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 origin-left bg-edge transition-colors group-hover:bg-signal/70"
                  />
                  <m.svg
                    viewBox="0 0 6 8"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: delay + 0.4 }}
                    className="absolute -right-px top-1/2 h-2 w-1.5 -translate-y-1/2 text-edge transition-colors group-hover:text-signal"
                  >
                    <path
                      d="M1 1l4 3-4 3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </m.svg>
                </span>
                <span className="sr-only">{t("ได้ผลเป็น", "resolves to")}</span>
                <m.span
                  initial={reduce ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: delay + 0.45,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="shrink-0 text-signal"
                >
                  {state}
                </m.span>
              </span>

              <BilingualStack
                as="span"
                className="block text-sm leading-snug text-zinc-300"
                th={project.proofTh ?? project.descriptionTh}
                en={project.proofEn ?? project.descriptionEn}
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
};

export default TransitionLedger;
