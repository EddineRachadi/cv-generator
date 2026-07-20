"use client";

import { useCVStore } from "@/store/useCVStore";
import { Plus, Trash2 } from "lucide-react";

export default function SkillsStep() {
  const skills = useCVStore((s) => s.data.skills);
  const addSkill = useCVStore((s) => s.addSkill);
  const updateSkill = useCVStore((s) => s.updateSkill);
  const removeSkill = useCVStore((s) => s.removeSkill);

  const languages = useCVStore((s) => s.data.languages);
  const addLanguage = useCVStore((s) => s.addLanguage);
  const updateLanguage = useCVStore((s) => s.updateLanguage);
  const removeLanguage = useCVStore((s) => s.removeLanguage);

  return (
    <div className="space-y-8">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Compétences
            </h2>
            <p className="text-sm text-slate-500">
              Notez votre niveau de maîtrise sur 5.
            </p>
          </div>
          <button type="button" onClick={addSkill} className="btn-secondary">
            <Plus size={16} /> Ajouter
          </button>
        </div>

        <div className="space-y-2">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3"
            >
              <input
                className="input-field flex-1"
                placeholder="React.js"
                value={skill.name}
                onChange={(e) =>
                  updateSkill(skill.id, { name: e.target.value })
                }
              />
              <input
                type="range"
                min={1}
                max={5}
                value={skill.level}
                onChange={(e) =>
                  updateSkill(skill.id, { level: Number(e.target.value) })
                }
              />
              <span className="w-6 text-center text-sm text-slate-500">
                {skill.level}/5
              </span>
              <button
                type="button"
                onClick={() => removeSkill(skill.id)}
                className="btn-danger"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {skills.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
              Aucune compétence ajoutée pour l&apos;instant.
            </p>
          )}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Langues</h2>
            <p className="text-sm text-slate-500">
              Les langues que vous parlez et votre niveau.
            </p>
          </div>
          <button
            type="button"
            onClick={addLanguage}
            className="btn-secondary"
          >
            <Plus size={16} /> Ajouter
          </button>
        </div>

        <div className="space-y-2">
          {languages.map((lang) => (
            <div
              key={lang.id}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3"
            >
              <input
                className="input-field flex-1"
                placeholder="Français"
                value={lang.name}
                onChange={(e) =>
                  updateLanguage(lang.id, { name: e.target.value })
                }
              />
              <select
                className="input-field w-44"
                value={lang.level}
                onChange={(e) =>
                  updateLanguage(lang.id, { level: e.target.value })
                }
              >
                <option>Débutant</option>
                <option>Intermédiaire</option>
                <option>Courant</option>
                <option>Langue maternelle</option>
              </select>
              <button
                type="button"
                onClick={() => removeLanguage(lang.id)}
                className="btn-danger"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {languages.length === 0 && (
            <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
              Aucune langue ajoutée pour l&apos;instant.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
