import React from "react";
import { getMetricValue } from "../../../../lib/utils";
import { useLanguage } from "../../../../context/LanguageContext";
import { ProjectMetric } from "../../../../types";

interface ProjectModalMetricsProps {
  metrics: ProjectMetric[];
}

export const ProjectModalMetrics: React.FC<ProjectModalMetricsProps> = ({
  metrics,
}) => {
  const { lang } = useLanguage();

  if (metrics.length === 0) return null;

  return (
    <div className="grid grid-cols-3 gap-3">
      {metrics.map((metric, idx) => (
        <div
          key={idx}
          className="p-3 rounded-lg bg-void border border-line text-center"
        >
          <span className="text-xs text-zinc-400 block mb-0.5 font-medium">
            {lang === "th" ? metric.labelTh : metric.labelEn}
          </span>
          <span className="text-sm sm:text-base font-semibold font-mono text-primary">
            {getMetricValue(metric, lang)}
          </span>
        </div>
      ))}
    </div>
  );
};
