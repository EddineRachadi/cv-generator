# 📄 CV Generator

Un générateur de CV en ligne construit avec **Next.js 14**, **TypeScript** et **Tailwind CSS**. L'utilisateur remplit un formulaire multi-étapes (infos personnelles, expérience, formation, compétences), visualise un aperçu en direct de son CV, puis l'exporte en **PDF** en un clic grâce à `@react-pdf/renderer`. Le projet a été publié en juin 2024.

## ✨ Fonctionnalités

- 📝 Formulaire multi-étapes avec barre de progression cliquable
- 💼 Gestion dynamique des expériences professionnelles (ajout/suppression illimités)
- 🎓 Gestion de la formation académique
- 🛠️ Compétences avec niveau de maîtrise (slider) et langues parlées
- 👀 Aperçu du CV en temps réel, mis à jour à chaque frappe
- 📥 Export PDF fidèle à l'aperçu (mise en page A4, prêt à l'emploi)
- 💾 État global géré avec **Zustand** (léger, sans boilerplate)
- 🎨 UI soignée avec **Tailwind CSS** et icônes **lucide-react**

## 🖥️ Aperçu

```
Étape 1 → Informations personnelles
Étape 2 → Expérience professionnelle
Étape 3 → Formation
Étape 4 → Compétences & langues
Étape 5 → Aperçu final + Export PDF
```

## 🚀 Installation

Prérequis : [Node.js](https://nodejs.org/) 18.17 ou supérieur.

```bash
# 1. Cloner le dépôt
git clone https://github.com/<votre-utilisateur>/cv-generator.git
cd cv-generator

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev
```

L'application est disponible sur [http://localhost:3000](http://localhost:3000).

## 🏗️ Build de production

```bash
npm run build
npm run start
```

## 🧱 Stack technique

| Techno | Usage |
|---|---|
| [Next.js 14](https://nextjs.org/) (App Router) | Framework React |
| [TypeScript](https://www.typescriptlang.org/) | Typage statique |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [Zustand](https://github.com/pmndrs/zustand) | Gestion d'état global |
| [@react-pdf/renderer](https://react-pdf.org/) | Génération du PDF côté client |
| [lucide-react](https://lucide.dev/) | Icônes |

## 📂 Structure du projet

```
cv-generator/
├── app/
│   ├── layout.tsx        # Layout racine
│   ├── page.tsx          # Page d'accueil
│   └── globals.css       # Styles globaux Tailwind
├── components/
│   ├── MultiStepForm.tsx # Orchestrateur des étapes
│   ├── StepIndicator.tsx # Barre de progression
│   ├── CVPreview.tsx     # Aperçu HTML du CV
│   ├── CVPdfDocument.tsx # Document PDF (react-pdf)
│   └── steps/            # Un composant par étape du formulaire
├── store/
│   └── useCVStore.ts     # Store Zustand (données du CV)
├── types/
│   └── cv.ts             # Types TypeScript partagés
└── public/
```

## 🗺️ Pistes d'amélioration

- [ ] Plusieurs modèles de mise en page (templates) au choix
- [ ] Sauvegarde automatique dans le `localStorage`
- [ ] Export en plusieurs formats (DOCX, image)
- [ ] Authentification pour sauvegarder plusieurs CV en ligne
- [ ] Import depuis un profil LinkedIn

## 📝 Licence

Ce projet est sous licence [MIT](./LICENSE).
