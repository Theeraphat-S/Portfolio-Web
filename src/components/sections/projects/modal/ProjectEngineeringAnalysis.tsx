import React from "react";
import {
  AlertCircle,
  Cpu,
  Scale,
  Search,
  TrendingUp,
} from "../../../icons/Icons";
import { useLanguage } from "../../../../context/LanguageContext";
import { ProjectItem } from "../../../../types";

interface ProjectEngineeringAnalysisProps {
  project: ProjectItem;
}

export const ProjectEngineeringAnalysis: React.FC<
  ProjectEngineeringAnalysisProps
> = ({ project }) => {
  const { lang, t } = useLanguage();

  const analysisCards = [
    {
      id: "problem",
      labelTh: "1. ปัญหาตั้งต้นหน้างาน (The Real Problem)",
      labelEn: "1. The Real Problem",
      content: lang === "th" ? project.problemTh : project.problemEn,
      icon: AlertCircle,
    },
    {
      id: "decision",
      labelTh: "2. การตัดสินใจเชิงเทคนิค (Architectural Decision)",
      labelEn: "2. Key Decision & Rationale",
      content:
        lang === "th"
          ? project.decisionRationaleTh
          : project.decisionRationaleEn,
      icon: Cpu,
    },
    {
      id: "tradeoffs",
      labelTh: "3. การยอมแลก (Key Trade-offs)",
      labelEn: "3. Key Trade-offs",
      content: lang === "th" ? project.tradeOffsTh : project.tradeOffsEn,
      icon: Scale,
    },
    {
      id: "evidence",
      labelTh: "4. สิ่งที่ค้นพบจากการทดสอบ (Field Evidence)",
      labelEn: "4. Evidence & Usability Insight",
      content: lang === "th" ? project.evidenceTh : project.evidenceEn,
      icon: Search,
    },
  ].filter((card): card is typeof card & { content: string } =>
    Boolean(card.content),
  );

  const outcomeText = lang === "th" ? project.outcomeTh : project.outcomeEn;
  const hasCaseStudy = analysisCards.length > 0 || Boolean(outcomeText);

  if (!hasCaseStudy) return null;

  return (
    <div className="space-y-3 pt-2">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-mono text-primary flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5" />
          {t(
            "การตัดสินใจเชิงวิศวกรรม & ผลกระทบ",
            "Engineering Decisions & Impact Analysis",
          )}
        </h4>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-void text-zinc-300 border border-line">
          Product Sense
        </span>
      </div>

      {analysisCards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {analysisCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="p-3.5 rounded-lg bg-void border border-line space-y-1.5"
              >
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-100">
                  <Icon className="w-3.5 h-3.5 shrink-0 text-primary" />
                  <span>{lang === "th" ? card.labelTh : card.labelEn}</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {card.content}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* 5. Measured Outcome & Business Impact */}
      {outcomeText && (
        <div className="p-3.5 rounded-lg bg-primary/[0.08] border border-primary space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-primary">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            <span>
              {t(
                "5. ผลลัพธ์และคุณค่าที่ส่งมอบ (Verified Outcomes & Impact)",
                "5. Verified Outcomes & Engineering Impact",
              )}
            </span>
          </div>
          <p className="text-xs text-zinc-200 leading-relaxed">{outcomeText}</p>
        </div>
      )}
    </div>
  );
};
