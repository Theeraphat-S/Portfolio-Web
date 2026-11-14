import React from "react";
import { Sparkles, CheckCircle2, Layers } from "../../../icons/Icons";
import { useLanguage } from "../../../../context/LanguageContext";
import { ProjectItem } from "../../../../types";

interface ProjectModalTechDetailsProps {
  project: ProjectItem;
}

export const ProjectModalTechDetails: React.FC<
  ProjectModalTechDetailsProps
> = ({ project }) => {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* Overview Description */}
      <div>
        <h4 className="text-xs font-mono text-primary mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          {t("ภาพรวมโครงการ", "Project Overview")}
        </h4>
        <p className="text-sm text-zinc-200 leading-relaxed bg-void p-4 rounded-lg border border-line">
          {lang === "th" ? project.descriptionTh : project.descriptionEn}
        </p>
      </div>

      {/* Key Technical Highlights */}
      <div>
        <h4 className="text-xs font-mono text-primary mb-3 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {t(
            "ฟีเจอร์หลักและการพัฒนาเชิงลึก",
            "Key Highlights & Implementation",
          )}
        </h4>
        <div className="space-y-2.5">
          {(lang === "th" ? project.highlightsTh : project.highlightsEn).map(
            (hl, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded-lg bg-void border border-line text-xs sm:text-sm text-zinc-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <span>{hl}</span>
              </div>
            ),
          )}
        </div>
      </div>

      {/* System Architecture */}
      <div>
        <h4 className="text-xs font-mono text-primary mb-2 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5" />
          {t("สถาปัตยกรรมระบบ (Architecture)", "System Architecture")}
        </h4>
        <div className="p-3.5 rounded-lg bg-void border border-line text-sm leading-relaxed text-zinc-300">
          {lang === "th" ? project.architectureTh : project.architectureEn}
        </div>
      </div>

      {/* Tech Stack Badges */}
      <div>
        <h4 className="text-xs font-mono text-zinc-400 mb-2">
          {t("เทคโนโลยีและเครื่องมือที่ใช้", "Technologies & Tools")}
        </h4>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-md bg-white/[0.03] border border-line text-xs font-mono text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </>
  );
};
