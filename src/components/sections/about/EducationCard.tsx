import React from "react";
import { BilingualStack } from "../../BilingualStack";
import { GraduationCap, MapPin } from "../../icons/Icons";
import { useLanguage } from "../../../context/LanguageContext";
import { PersonalInfo } from "../../../types";
import { SpotlightCard } from "../../reactbits/SpotlightCard";

interface EducationCardProps {
  personal: PersonalInfo;
}

export const EducationCard: React.FC<EducationCardProps> = ({ personal }) => {
  const { t } = useLanguage();

  return (
    <div className="md:col-span-1 lg:col-span-1">
      <SpotlightCard
        spotlightColor="rgba(64,220,255, 0.15)"
        className="h-full flex flex-col justify-between"
        data-cursor-text="Maejo IT"
      >
        <div>
          <div className="flex items-center gap-2.5 text-cyan-400 mb-3">
            <GraduationCap className="w-5 h-5" />
            <span className="text-xs font-mono font-semibold">
              {t("ประวัติการศึกษา", "Education")}
            </span>
          </div>
          <BilingualStack
            as="h3"
            className="text-lg font-semibold text-white"
            th={personal.education.universityTh}
            en={personal.education.universityEn}
          />
          <BilingualStack
            className="text-sm font-medium text-cyan-300 mt-1"
            th={personal.education.degreeTh}
            en={personal.education.degreeEn}
          />
          <BilingualStack
            className="text-xs text-zinc-400 font-mono mt-1"
            th={personal.education.yearsTh}
            en={personal.education.yearsEn}
          />
          <p className="text-xs text-zinc-300 mt-3 leading-relaxed">
            {t(
              "ศึกษาเจาะลึกโครงสร้างข้อมูล อัลกอริทึม ระบบฐานข้อมูล การพัฒนาซอฟต์แวร์ฝั่งไคลเอนต์และเซิร์ฟเวอร์ และได้รับคัดเลือกเป็น TA ประจำภาควิชา 4 เทอม",
              "Comprehensive studies in Data Structures, Algorithms, Relational Databases, and Client/Server Engineering. Selected as departmental TA for 4 semesters.",
            )}
          </p>
        </div>

        <div className="pt-3 mt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            เชียงใหม่ (Chiang Mai)
          </span>
          <span className="text-cyan-400 font-mono font-medium">
            Class 2565-2569
          </span>
        </div>
      </SpotlightCard>
    </div>
  );
};
