export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  photoUri: string | null;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  link: string;
  technologies: string[];
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: "basic" | "conversational" | "fluent" | "native";
}

export interface CertificateItem {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialUrl: string;
}

export interface ReferenceItem {
  id: string;
  name: string;
  relationship: string;
  email: string;
  phone: string;
}

export type CvTemplateId = "modern" | "professional" | "minimal";

export interface CvDocument {
  id: string;
  title: string;
  templateId: CvTemplateId;
  accentColor: string;
  fontFamily: string;
  personalInfo: PersonalInfo;
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  languages: LanguageItem[];
  certificates: CertificateItem[];
  references: ReferenceItem[];
  updatedAt: string;
  completionPercent: number;
}

export const CV_STEPS = [
  "personal",
  "education",
  "experience",
  "skills",
  "projects",
  "languages",
  "certificates",
  "references",
] as const;

export type CvStep = (typeof CV_STEPS)[number];
