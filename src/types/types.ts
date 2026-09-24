// Shared data shapes for everything rendered on the site.
// All dates are plain display strings (for example "Aug 2022").
// Date objects are avoided on purpose: they format differently on the
// server and in the browser, which causes hydration errors.

export interface Personal {
  firstName: string;
  lastName: string;
  // A short paragraph shown under the photo on the home page.
  bio: string;
  emailAddress: string;
  // Phone is a string so leading zeros, spaces, and "+" survive.
  phone: string;
  physicalLocation: string;
  githubUrl: string;
  linkedInUrl: string;
  // Leave empty to show the placeholder avatar on the home page.
  photoUrl: string;
}

export interface EducationEntry {
  collegeName: string;
  degreeTitle: string;
  major: string;
  // Optional because not every degree has a minor.
  minor?: string;
  startDate: string;
  endDate: string;
  location: string;
  // Optional because not every degree has club involvement.
  clubs?: string;
  courses: string[];
  // A photo or scan of the degree certificate. Leave empty to show
  // a placeholder box in the Education modal.
  degreeImageUrl: string;
}

export interface Certification {
  name: string;
  // The issuer's credential or badge number.
  credentialId: string;
  issueDate: string;
  // The issuer's page for this certification. Leave empty to show the
  // entry without a link out.
  credentialUrl: string;
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface WorkExperienceEntry {
  companyName: string;
  companyLocation: string;
  designation: string;
  startDate: string;
  endDate: string;
  duties: string[];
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
