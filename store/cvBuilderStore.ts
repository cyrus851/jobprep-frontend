import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandAsyncStorage } from "@config/storage";
import { generateId } from "@utils/id";
import {
  CertificateItem,
  CvDocument,
  CvStep,
  CV_STEPS,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  ReferenceItem,
  SkillItem,
} from "@/types";

const emptyDraft: CvDocument = {
  id: generateId("cv"),
  title: "Untitled CV",
  templateId: "modern",
  accentColor: "#4F46E5",
  fontFamily: "Inter",
  personalInfo: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    summary: "",
    photoUri: null,
  },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  languages: [],
  certificates: [],
  references: [],
  updatedAt: new Date().toISOString(),
  completionPercent: 0,
};

function computeCompletion(draft: CvDocument): number {
  const checks = [
    !!draft.personalInfo.fullName && !!draft.personalInfo.email,
    draft.education.length > 0,
    draft.experience.length > 0,
    draft.skills.length > 0,
    draft.projects.length > 0,
    draft.languages.length > 0,
    draft.certificates.length > 0,
    draft.references.length > 0,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

interface CvBuilderState {
  draft: CvDocument;
  currentStep: CvStep;
  goToStep: (step: CvStep) => void;
  nextStep: () => void;
  previousStep: () => void;
  updatePersonalInfo: (patch: Partial<CvDocument["personalInfo"]>) => void;
  setTemplate: (templateId: CvDocument["templateId"]) => void;
  setAccentColor: (color: string) => void;
  setFontFamily: (font: string) => void;
  addEducation: (item: Omit<EducationItem, "id">) => void;
  removeEducation: (id: string) => void;
  addExperience: (item: Omit<ExperienceItem, "id">) => void;
  removeExperience: (id: string) => void;
  addSkill: (item: Omit<SkillItem, "id">) => void;
  removeSkill: (id: string) => void;
  addProject: (item: Omit<ProjectItem, "id">) => void;
  removeProject: (id: string) => void;
  addLanguage: (item: Omit<LanguageItem, "id">) => void;
  removeLanguage: (id: string) => void;
  addCertificate: (item: Omit<CertificateItem, "id">) => void;
  removeCertificate: (id: string) => void;
  addReference: (item: Omit<ReferenceItem, "id">) => void;
  removeReference: (id: string) => void;
  resetDraft: () => void;
}

export const useCvBuilderStore = create<CvBuilderState>()(
  persist(
    (set, get) => {
      const touch = (patch: Partial<CvDocument>) => {
        const draft = { ...get().draft, ...patch, updatedAt: new Date().toISOString() };
        draft.completionPercent = computeCompletion(draft);
        set({ draft });
      };

      return {
        draft: emptyDraft,
        currentStep: "personal",

        goToStep: (currentStep) => set({ currentStep }),
        nextStep: () => {
          const index = CV_STEPS.indexOf(get().currentStep);
          set({ currentStep: CV_STEPS[Math.min(index + 1, CV_STEPS.length - 1)] });
        },
        previousStep: () => {
          const index = CV_STEPS.indexOf(get().currentStep);
          set({ currentStep: CV_STEPS[Math.max(index - 1, 0)] });
        },

        updatePersonalInfo: (patch) =>
          touch({ personalInfo: { ...get().draft.personalInfo, ...patch } }),
        setTemplate: (templateId) => touch({ templateId }),
        setAccentColor: (accentColor) => touch({ accentColor }),
        setFontFamily: (fontFamily) => touch({ fontFamily }),

        addEducation: (item) =>
          touch({ education: [...get().draft.education, { ...item, id: generateId("edu") }] }),
        removeEducation: (id) =>
          touch({ education: get().draft.education.filter((e) => e.id !== id) }),

        addExperience: (item) =>
          touch({ experience: [...get().draft.experience, { ...item, id: generateId("exp") }] }),
        removeExperience: (id) =>
          touch({ experience: get().draft.experience.filter((e) => e.id !== id) }),

        addSkill: (item) =>
          touch({ skills: [...get().draft.skills, { ...item, id: generateId("skill") }] }),
        removeSkill: (id) => touch({ skills: get().draft.skills.filter((s) => s.id !== id) }),

        addProject: (item) =>
          touch({ projects: [...get().draft.projects, { ...item, id: generateId("proj") }] }),
        removeProject: (id) =>
          touch({ projects: get().draft.projects.filter((p) => p.id !== id) }),

        addLanguage: (item) =>
          touch({ languages: [...get().draft.languages, { ...item, id: generateId("lang") }] }),
        removeLanguage: (id) =>
          touch({ languages: get().draft.languages.filter((l) => l.id !== id) }),

        addCertificate: (item) =>
          touch({
            certificates: [...get().draft.certificates, { ...item, id: generateId("cert") }],
          }),
        removeCertificate: (id) =>
          touch({ certificates: get().draft.certificates.filter((c) => c.id !== id) }),

        addReference: (item) =>
          touch({ references: [...get().draft.references, { ...item, id: generateId("ref") }] }),
        removeReference: (id) =>
          touch({ references: get().draft.references.filter((r) => r.id !== id) }),

        resetDraft: () => set({ draft: { ...emptyDraft, id: generateId("cv") }, currentStep: "personal" }),
      };
    },
    {
      name: "jobprep.cv-draft",
      storage: createJSONStorage(() => zustandAsyncStorage),
    },
  ),
);
