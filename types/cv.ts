export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 1 à 5
}

export interface CVData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  languages: { id: string; name: string; level: string }[];
}

export const emptyPersonalInfo: PersonalInfo = {
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  address: "",
  linkedin: "",
  website: "",
  summary: "",
};

export const emptyCVData: CVData = {
  personalInfo: emptyPersonalInfo,
  experiences: [],
  education: [],
  skills: [],
  languages: [],
};

export type StepId =
  | "personal"
  | "experience"
  | "education"
  | "skills"
  | "preview";

export const STEPS: { id: StepId; label: string }[] = [
  { id: "personal", label: "Informations" },
  { id: "experience", label: "Expérience" },
  { id: "education", label: "Formation" },
  { id: "skills", label: "Compétences" },
  { id: "preview", label: "Aperçu & Export" },
];
