export interface Personal {
  firstName: string;
  lastName: string;
  bio: string;
  whoAmI: string;
  whatIDo: string;
  emailAddress: string;
  phone: string;
  physicalLocation: string;
  githubUrl: string;
  linkedInUrl: string;
  xUrl: string;
  steamUrl: string;
  photoUrl: string;
}
export interface ContactEntry {
  email: string;
  mobile: string;
  linkedin: string;
}
export interface EducationEntry {
  collegeName: string;
  degreeTitle: string;
  major: string;
  minor?: string;
  startDate: string;
  endDate: string;
  location: string;
  clubs?: string;
  score?: string;
  courses: string[];
  degreeImageUrl: string;
}
export interface Certification {
  name: string;
  credentialId: string;
  issueDate: string;
  credentialUrl: string;
}
export interface Project {
  title: string;
  techStack: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}
export interface WorkExperienceEntry {
  companyName: string;
  companyLocation: string;
  designation: string;
  startDate: string;
  endDate: string;
  duties: string[];
  logoUrl?: string;
  companyUrl?: string;
}
export interface Interests {
  indoor: string[];
  outdoor: string[];
  music: string[];
  games: string[];
}
export interface TechnicalSkills {
  programmingLanguages: string[];
  frontend: string[];
  backend: string[];
  networks: string[];
  databases: string[];
  testing: string[];
  cloudServices: string[];
  devOps: string[];
}
