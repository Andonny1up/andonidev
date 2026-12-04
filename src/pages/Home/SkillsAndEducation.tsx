import { useTranslation } from "react-i18next";
import { FaAward, FaGraduationCap, FaLayerGroup } from "react-icons/fa6";

interface SkillGroup {
  category: string;
  items: string[];
}

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

interface HighlightItem {
  title: string;
  detail: string;
}

const SkillsAndEducation = () => {
  const { t } = useTranslation();
  const skillGroups = t("skills_section.groups", { returnObjects: true }) as SkillGroup[];
  const education = t("education_section.items", { returnObjects: true }) as EducationItem[];
  const highlights = t("education_section.highlights", { returnObjects: true }) as HighlightItem[];
  const languages = t("education_section.languages", { returnObjects: true }) as string[];

  return (
    <section className="pb-20 space-y-16">
      {/* Tech Stack */}
      <div>
        <h2 className="text-3xl flex items-center gap-2 font-bold mb-6">
          <FaLayerGroup />
          {t("skills_section.title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="p-5 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800 shadow-sm"
            >
              <h3 className="text-base font-bold text-blue-600 dark:text-yellow-400 mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-gray-800 dark:bg-slate-800 dark:text-slate-200 border border-gray-200/70 dark:border-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education & Competitive Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl flex items-center gap-2 font-bold mb-5">
            <FaAward className="text-blue-600 dark:text-yellow-400" />
            {t("education_section.highlights_title")}
          </h2>
          <ul className="space-y-3">
            {highlights.map((item) => (
              <li
                key={item.title}
                className="p-4 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800"
              >
                <p className="font-bold text-sm text-gray-900 dark:text-white">{item.title}</p>
                <p className="text-xs text-gray-600 dark:text-slate-400 mt-1">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl flex items-center gap-2 font-bold mb-5">
              <FaGraduationCap className="text-blue-600 dark:text-yellow-400" />
              {t("education_section.title")}
            </h2>
            <ul className="space-y-3">
              {education.map((edu) => (
                <li
                  key={edu.degree}
                  className="p-4 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800"
                >
                  <p className="font-bold text-sm text-gray-900 dark:text-white">{edu.degree}</p>
                  <p className="text-xs text-gray-600 dark:text-slate-400 mt-1">
                    {edu.institution} · {edu.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-white/70 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-blue-600 dark:text-yellow-400 mb-2">
              {t("education_section.languages_title")}
            </h3>
            <ul className="space-y-1 text-xs text-gray-700 dark:text-slate-300">
              {languages.map((lang) => (
                <li key={lang}>{lang}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsAndEducation;
