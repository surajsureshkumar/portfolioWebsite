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

export interface Experience {
  companyName: string;
  companyLocation: string;
  companyStartDate: Date;
  companyEndDate: Date;
  designation: string;
  duties: ArrayofStrings;
}
