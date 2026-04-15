export interface Personal {
  firstName: string;
  lastName: string;
  phone: number;
  emailAddress: string;
  physicalLocation: string;
  githubUrl: string;
  linkedInURL: string;
}
export interface ArrayofStrings {
  courses: Array<string>;
}
export interface MastersEducation {
  mastersCollegeName: string;
  mastersMajor: string;
  mastersMinor: string;
  mastersDegreeTitle: string;
  mastersStartDate: Date;
  mastersEndDate: Date;
  mastersClubs: string;
  mastersLocation: string;
  mastersCourses: ArrayofStrings;
}

export interface BachelorsEducation {
  bachelorsCollegeName: string;
  bachelorsMajor: string;
  bachelorsDegreeTitle: string;
  bachelorsStartDate: Date;
  bachelorsEndDate: Date;
  bachelorsLocation: string;
  bachelorsCourses: ArrayofStrings;
}

export interface WorkExperience {
  companyName: string;
  companyLocation: string;
  companyStartDate: Date;
  companyEndDate: Date;
  designation: string;
  duties: ArrayofStrings;
}

export interface Intrests {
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
