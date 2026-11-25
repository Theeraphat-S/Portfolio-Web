import React from "react";
import { createPortal } from "react-dom";
import { m, AnimatePresence } from "motion/react";
import { TRANSITION_BASE } from "../../../../lib/motion";
import { ProjectItem } from "../../../../types";
import { ProjectModalHeader } from "./ProjectModalHeader";
import { ProjectModalMetrics } from "./ProjectModalMetrics";
import { ProjectEngineeringAnalysis } from "./ProjectEngineeringAnalysis";
import { ProjectModalTechDetails } from "./ProjectModalTechDetails";
import { ProjectModalFooter } from "./ProjectModalFooter";
import { useDialog } from "../../../../hooks/useDialog";

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  const modalContainerRef = React.useRef<HTMLDivElement>(null);
  useDialog(project !== null, modalContainerRef, onClose);

  // Portal to <body> so no transformed/blurred ancestor or stacking
  // context can clip the overlay or let fixed chrome sit above it.
  return createPortal(
    <AnimatePresence>
      {project && (
        <m.div
          key="project-modal-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={TRANSITION_BASE}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden cursor-default"
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-void/85 backdrop-blur-xl -z-10"
            aria-hidden="true"
          />

          <m.div
            ref={modalContainerRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 36, stiffness: 320 }}
            className="bezel relative w-full max-w-3xl shadow-modal max-h-[90vh] flex flex-col my-auto outline-none"
          >
            <div className="bezel-core relative flex min-h-0 flex-1 flex-col overflow-hidden bg-surface border border-line p-[1.0625rem] sm:p-[1.5625rem]">
              {/* Top Decorative Border Highlight */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-signal to-transparent" />

              <ProjectModalHeader project={project} onClose={onClose} />

              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain py-6 space-y-6 pr-1 custom-scrollbar"
              >
                <ProjectModalTechDetails project={project} />
                <ProjectModalMetrics metrics={project.metrics} />
                <ProjectEngineeringAnalysis project={project} />
              </div>

              <ProjectModalFooter project={project} onClose={onClose} />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default ProjectModal;
