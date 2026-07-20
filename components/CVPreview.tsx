"use client";

import { useCVStore } from "@/store/useCVStore";

function formatDate(value: string) {
  if (!value) return "";
  const [year, month] = value.split("-");
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("fr-FR", { month: "short", year: "numeric" });
}

export default function CVPreview() {
  const { personalInfo, experiences, education, skills, languages } =
    useCVStore((s) => s.data);

  return (
    <div
      id="cv-preview"
      className="mx-auto w-full max-w-[210mm] rounded-lg bg-white p-10 text-slate-800 shadow-lg"
    >
      <header className="border-b-2 border-primary-600 pb-4">
        <h1 className="text-3xl font-bold text-slate-900">
          {personalInfo.fullName || "Votre nom complet"}
        </h1>
        <p className="mt-1 text-lg font-medium text-primary-700">
          {personalInfo.jobTitle || "Titre du poste"}
        </p>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.address && <span>{personalInfo.address}</span>}
          {personalInfo.linkedin && <span>{personalInfo.linkedin}</span>}
          {personalInfo.website && <span>{personalInfo.website}</span>}
        </div>
      </header>

      {personalInfo.summary && (
        <section className="mt-4">
          <h2 className="text-sm font-bold uppercase tracking-wide text-primary-700">
            Profil
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {experiences.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-primary-700">
            Expérience professionnelle
          </h2>
          <div className="mt-2 space-y-3">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between">
                  <p className="font-semibold text-slate-900">
                    {exp.position || "Poste"}{" "}
                    {exp.company && (
                      <span className="font-normal text-slate-500">
                        — {exp.company}
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-400">
                    {formatDate(exp.startDate)} —{" "}
                    {exp.current ? "Présent" : formatDate(exp.endDate)}
                  </p>
                </div>
                {exp.location && (
                  <p className="text-xs text-slate-400">{exp.location}</p>
                )}
                {exp.description && (
                  <p className="mt-1 whitespace-pre-line text-sm text-slate-600">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-primary-700">
            Formation
          </h2>
          <div className="mt-2 space-y-2">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex flex-wrap items-baseline justify-between">
                  <p className="font-semibold text-slate-900">
                    {edu.degree || "Diplôme"}
                    {edu.field && `, ${edu.field}`}
                  </p>
                  <p className="text-xs text-slate-400">
                    {formatDate(edu.startDate)} —{" "}
                    {edu.current ? "Présent" : formatDate(edu.endDate)}
                  </p>
                </div>
                {edu.school && (
                  <p className="text-xs text-slate-500">{edu.school}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {skills.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-primary-700">
            Compétences
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {skills
              .filter((s) => s.name)
              .map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700"
                >
                  {skill.name}
                </span>
              ))}
          </div>
        </section>
      )}

      {languages.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-primary-700">
            Langues
          </h2>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600">
            {languages
              .filter((l) => l.name)
              .map((lang) => (
                <span key={lang.id}>
                  <strong>{lang.name}</strong> — {lang.level}
                </span>
              ))}
          </div>
        </section>
      )}
    </div>
  );
}
