import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import {
  CVData,
  Education,
  Experience,
  PersonalInfo,
  Skill,
  StepId,
  emptyCVData,
} from "@/types/cv";

interface CVStore {
  data: CVData;
  currentStep: StepId;
  setCurrentStep: (step: StepId) => void;
  updatePersonalInfo: (info: Partial<PersonalInfo>) => void;

  addExperience: () => void;
  updateExperience: (id: string, data: Partial<Experience>) => void;
  removeExperience: (id: string) => void;

  addEducation: () => void;
  updateEducation: (id: string, data: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  addSkill: () => void;
  updateSkill: (id: string, data: Partial<Skill>) => void;
  removeSkill: (id: string) => void;

  addLanguage: () => void;
  updateLanguage: (
    id: string,
    data: Partial<{ name: string; level: string }>
  ) => void;
  removeLanguage: (id: string) => void;

  resetAll: () => void;
}

export const useCVStore = create<CVStore>((set) => ({
  data: emptyCVData,
  currentStep: "personal",

  setCurrentStep: (step) => set({ currentStep: step }),

  updatePersonalInfo: (info) =>
    set((state) => ({
      data: {
        ...state.data,
        personalInfo: { ...state.data.personalInfo, ...info },
      },
    })),

  addExperience: () =>
    set((state) => ({
      data: {
        ...state.data,
        experiences: [
          ...state.data.experiences,
          {
            id: uuidv4(),
            company: "",
            position: "",
            location: "",
            startDate: "",
            endDate: "",
            current: false,
            description: "",
          },
        ],
      },
    })),

  updateExperience: (id, data) =>
    set((state) => ({
      data: {
        ...state.data,
        experiences: state.data.experiences.map((exp) =>
          exp.id === id ? { ...exp, ...data } : exp
        ),
      },
    })),

  removeExperience: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        experiences: state.data.experiences.filter((exp) => exp.id !== id),
      },
    })),

  addEducation: () =>
    set((state) => ({
      data: {
        ...state.data,
        education: [
          ...state.data.education,
          {
            id: uuidv4(),
            school: "",
            degree: "",
            field: "",
            startDate: "",
            endDate: "",
            current: false,
          },
        ],
      },
    })),

  updateEducation: (id, data) =>
    set((state) => ({
      data: {
        ...state.data,
        education: state.data.education.map((edu) =>
          edu.id === id ? { ...edu, ...data } : edu
        ),
      },
    })),

  removeEducation: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        education: state.data.education.filter((edu) => edu.id !== id),
      },
    })),

  addSkill: () =>
    set((state) => ({
      data: {
        ...state.data,
        skills: [...state.data.skills, { id: uuidv4(), name: "", level: 3 }],
      },
    })),

  updateSkill: (id, data) =>
    set((state) => ({
      data: {
        ...state.data,
        skills: state.data.skills.map((skill) =>
          skill.id === id ? { ...skill, ...data } : skill
        ),
      },
    })),

  removeSkill: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        skills: state.data.skills.filter((skill) => skill.id !== id),
      },
    })),

  addLanguage: () =>
    set((state) => ({
      data: {
        ...state.data,
        languages: [
          ...state.data.languages,
          { id: uuidv4(), name: "", level: "Intermédiaire" },
        ],
      },
    })),

  updateLanguage: (id, data) =>
    set((state) => ({
      data: {
        ...state.data,
        languages: state.data.languages.map((lang) =>
          lang.id === id ? { ...lang, ...data } : lang
        ),
      },
    })),

  removeLanguage: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        languages: state.data.languages.filter((lang) => lang.id !== id),
      },
    })),

  resetAll: () => set({ data: emptyCVData, currentStep: "personal" }),
}));
