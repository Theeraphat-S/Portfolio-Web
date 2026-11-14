import React from "react";
import { m, AnimatePresence } from "motion/react";
import { TRANSITION_BASE } from "../../lib/motion";
import { CheckCircle2 } from "../icons/Icons";

/**
 * Material snackbar for the device demos, anchored above the element that
 * contains it (the containing block must be `relative`).
 */
export const AppSnackbar: React.FC<{ message: string | null }> = ({
  message,
}) => (
  <AnimatePresence>
    {message && (
      <m.div
        key={message}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={TRANSITION_BASE}
        role="status"
        className="absolute inset-x-3 bottom-full mb-2 flex items-center gap-2 rounded-lg bg-snackbar px-3 py-2.5 text-[12px] text-snackbar-text shadow-lg"
      >
        <CheckCircle2
          className="h-4 w-4 shrink-0 text-snackbar-success"
          aria-hidden="true"
        />
        {message}
      </m.div>
    )}
  </AnimatePresence>
);

export default AppSnackbar;
