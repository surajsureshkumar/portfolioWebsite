export interface Personal {
  firstName: string;
  lastName: string;
  phoneNumber: number;
  emailAddress: string;
  physicalAddress: string;
  githubURL: string;
  linkedInURL: string;
  resume: string;
  bio: string;
}

export interface MastersSemester {
  term: "Fall" | "Spring" | "Summer";
  courses: string[];
}

export interface Masters {
  collegeName: string;
  major: string;
  minor: string;
  degreeTitle: string;
  startDate: string;
  endDate: string;
  clubs: string;
  location: string;
  semesters: MastersSemester[];
}

export interface BachelorsSemester {
  term:
    | "First Semester"
    | "Second Semester"
    | "Third Semester"
    | "Fourth Semester"
    | "Fifth Semester"
    | "Sixth Semester"
    | "Seventh Semester"
    | "Eighth Semester";
  courses: string[];
}

export interface Bachelors {
  collegeName: string;
  major: string;
  degreeTitle: string;
  startDate: string;
  endDate: string;
  location: string;
  semesters: BachelorsSemester[];
}

export interface Company {
  companyName: string;
  startDate: string;
  endDate: string;
  role: string;
  location: string;
  workDone: string[];
}

export interface WorkExperience {
  companies: Company[];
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
