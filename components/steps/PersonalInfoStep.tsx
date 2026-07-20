"use client";

import { useCVStore } from "@/store/useCVStore";

export default function PersonalInfoStep() {
  const personalInfo = useCVStore((s) => s.data.personalInfo);
  const updatePersonalInfo = useCVStore((s) => s.updatePersonalInfo);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Informations personnelles
        </h2>
        <p className="text-sm text-slate-500">
          Ces informations apparaîtront en haut de votre CV.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label-field">Nom complet</label>
          <input
            className="input-field"
            placeholder="Jean Dupont"
            value={personalInfo.fullName}
            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
          />
        </div>
        <div>
          <label className="label-field">Titre du poste recherché</label>
          <input
            className="input-field"
            placeholder="Développeur Full-Stack"
            value={personalInfo.jobTitle}
            onChange={(e) => updatePersonalInfo({ jobTitle: e.target.value })}
          />
        </div>
        <div>
          <label className="label-field">Email</label>
          <input
            type="email"
            className="input-field"
            placeholder="jean.dupont@email.com"
            value={personalInfo.email}
            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
          />
        </div>
        <div>
          <label className="label-field">Téléphone</label>
          <input
            className="input-field"
            placeholder="+221 77 000 00 00"
            value={personalInfo.phone}
            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
          />
        </div>
        <div>
          <label className="label-field">Adresse / Ville</label>
          <input
            className="input-field"
            placeholder="Dakar, Sénégal"
            value={personalInfo.address}
            onChange={(e) => updatePersonalInfo({ address: e.target.value })}
          />
        </div>
        <div>
          <label className="label-field">LinkedIn</label>
          <input
            className="input-field"
            placeholder="linkedin.com/in/jeandupont"
            value={personalInfo.linkedin}
            onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label-field">Site web / Portfolio</label>
          <input
            className="input-field"
            placeholder="jeandupont.dev"
            value={personalInfo.website}
            onChange={(e) => updatePersonalInfo({ website: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="label-field">Résumé professionnel</label>
        <textarea
          className="input-field min-h-[110px] resize-y"
          placeholder="Développeur passionné avec 5 ans d'expérience dans la création d'applications web performantes..."
          value={personalInfo.summary}
          onChange={(e) => updatePersonalInfo({ summary: e.target.value })}
        />
      </div>
    </div>
  );
}
