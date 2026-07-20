"use client";

import { useCVStore } from "@/store/useCVStore";
import { Plus, Trash2 } from "lucide-react";

export default function ExperienceStep() {
  const experiences = useCVStore((s) => s.data.experiences);
  const addExperience = useCVStore((s) => s.addExperience);
  const updateExperience = useCVStore((s) => s.updateExperience);
  const removeExperience = useCVStore((s) => s.removeExperience);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Expérience professionnelle
          </h2>
          <p className="text-sm text-slate-500">
            Ajoutez vos postes précédents, du plus récent au plus ancien.
          </p>
        </div>
        <button type="button" onClick={addExperience} className="btn-secondary">
          <Plus size={16} /> Ajouter
        </button>
      </div>

      {experiences.length === 0 && (
        <p className="rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          Aucune expérience ajoutée pour l&apos;instant.
        </p>
      )}

      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                Expérience {index + 1}
              </span>
              <button
                type="button"
                onClick={() => removeExperience(exp.id)}
                className="btn-danger"
              >
                <Trash2 size={14} /> Supprimer
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="label-field">Poste</label>
                <input
                  className="input-field"
                  placeholder="Développeur Frontend"
                  value={exp.position}
                  onChange={(e) =>
                    updateExperience(exp.id, { position: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="label-field">Entreprise</label>
                <input
                  className="input-field"
                  placeholder="Acme Corp"
                  value={exp.company}
                  onChange={(e) =>
                    updateExperience(exp.id, { company: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="label-field">Lieu</label>
                <input
                  className="input-field"
                  placeholder="Dakar, Sénégal"
                  value={exp.location}
                  onChange={(e) =>
                    updateExperience(exp.id, { location: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-field">Début</label>
                  <input
                    type="month"
                    className="input-field"
                    value={exp.startDate}
                    onChange={(e) =>
                      updateExperience(exp.id, { startDate: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="label-field">Fin</label>
                  <input
                    type="month"
                    className="input-field"
                    disabled={exp.current}
                    value={exp.endDate}
                    onChange={(e) =>
                      updateExperience(exp.id, { endDate: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <label className="mt-2 flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={exp.current}
                onChange={(e) =>
                  updateExperience(exp.id, { current: e.target.checked })
                }
              />
              Poste actuel
            </label>

            <div className="mt-3">
              <label className="label-field">Description</label>
              <textarea
                className="input-field min-h-[90px] resize-y"
                placeholder="Développement de fonctionnalités clés, encadrement d'une équipe de 3 personnes..."
                value={exp.description}
                onChange={(e) =>
                  updateExperience(exp.id, { description: e.target.value })
                }
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
