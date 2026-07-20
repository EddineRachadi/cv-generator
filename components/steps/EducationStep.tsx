"use client";

import { useCVStore } from "@/store/useCVStore";
import { Plus, Trash2 } from "lucide-react";

export default function EducationStep() {
  const education = useCVStore((s) => s.data.education);
  const addEducation = useCVStore((s) => s.addEducation);
  const updateEducation = useCVStore((s) => s.updateEducation);
  const removeEducation = useCVStore((s) => s.removeEducation);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Formation</h2>
          <p className="text-sm text-slate-500">
            Vos diplômes et parcours académique.
          </p>
        </div>
        <button type="button" onClick={addEducation} className="btn-secondary">
          <Plus size={16} /> Ajouter
        </button>
      </div>

      {education.length === 0 && (
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Aucune formation ajoutée pour l&apos;instant.
        </p>
      )}

      <div className="space-y-4">
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Formation {index + 1}
              </span>
              <button
                type="button"
                onClick={() => removeEducation(edu.id)}
                className="btn-danger"
              >
                <Trash2 size={14} /> Supprimer
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="label-field">Établissement</label>
                <input
                  className="input-field"
                  placeholder="Université Cheikh Anta Diop"
                  value={edu.school}
                  onChange={(e) =>
                    updateEducation(edu.id, { school: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="label-field">Diplôme</label>
                <input
                  className="input-field"
                  placeholder="Master"
                  value={edu.degree}
                  onChange={(e) =>
                    updateEducation(edu.id, { degree: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="label-field">Domaine d&apos;étude</label>
                <input
                  className="input-field"
                  placeholder="Informatique"
                  value={edu.field}
                  onChange={(e) =>
                    updateEducation(edu.id, { field: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Début</label>
                  <input
                    type="month"
                    className="input-field"
                    value={edu.startDate}
                    onChange={(e) =>
                      updateEducation(edu.id, { startDate: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">Fin</label>
                  <input
                    type="month"
                    className="input-field"
                    disabled={edu.current}
                    value={edu.endDate}
                    onChange={(e) =>
                      updateEducation(edu.id, { endDate: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={edu.current}
                onChange={(e) =>
                  updateEducation(edu.id, { current: e.target.checked })
                }
              />
              En cours
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
