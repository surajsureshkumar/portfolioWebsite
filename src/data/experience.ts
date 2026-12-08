import { WorkExperienceEntry } from "@/types/types";
export const experience: WorkExperienceEntry[] = [
  {
    companyName: "Ksense Technology Group LLC",
    companyLocation: "Salt Lake City, Utah",
    designation: "Mid Level FullStack Engineer",
    startDate: "January 2026",
    endDate: "July 2026",
    logoUrl: "/logos/ksense.svg",
    companyUrl: "https://ksensetech.com",
    duties: [
      "Implemented a multi tenant feature, isolating API calls to particular user workspace for all endpoints with server and UI enforced permission checks, feature served 5000+ users, covered by Playwright E2E tests.",
      "Setup pipeline infrastructure and integrated attribution API to process and store Zoom Contact Center webhook data for its entire lifecycle, 500+ calls on a daily process stored into Google Big Query, secured with Zoom CRC validation and HMAC-SHA256 signature verification.",
      "Designed dbt snapshot data pipepline on a VPS to capture changes to historical ERP/CRM data with n8n workflow to send data quality alerts.",
    ],
  },
  {
    companyName: "Saayam For All",
    companyLocation: "Redwood City, California",
    designation: "Backend Developer (Volunteer)",
    startDate: "March 2025",
    endDate: "January 2026",
    logoUrl: "/logos/saayam.webp",
    companyUrl: "https://saayamforall.org",
    duties: [
      "Developed Spring Boot APIs, React.js UI components for a non-profit platform going 0-to-1 empowering people to request help on food, housing and medical resources.",
      "Implemented unit and smoke test suites running in CI on pull requests, using Jest and Playwright to validate application flow and catch regressions.",
      "Improved user navigation by developing a breadcrumb trail using React.js.",
    ],
  },
  {
    companyName: "Humanoid Systems Pvt Ltd.",
    companyLocation: "Bengaluru, India",
    designation: "Junior Backend Developer",
    startDate: "October 2021",
    endDate: "July 2022",
    logoUrl: "/logos/humanoid.jpg",
    companyUrl: "https://www.linkedin.com/company/humanoid-systems/",
    duties: [
      "Developed ride booking  REST API endpoints, stripe payment integration for a ride sharing mobile application serving 2000+ users in Nigeria using Firebase Cloud Functions and Node.js.",
      "Created LLD and HLD for multiple applications covering architecture, data flow, interfaces, methods, diagrams.",
      "Participated in agile ceremonies such as sprint planning, standups, reviews to foster team alignment.",
    ],
  },
  {
    companyName: "Neoastra Pvt Ltd",
    companyLocation: "Bengaluru, India",
    designation: "Software Development Intern",
    startDate: "May 2021",
    endDate: "October 2021",
    logoUrl: "/logos/neoastra.png",
    companyUrl: "https://neoastra.com",
    duties: [
      "Designed REST API endpoints using Java, Spring Boot, MongoDB for e-commerce microservices infrastructure.",
      "Built a event-driven order processing system using Lambda, SQS, mobile notifications from SNS for users subcribed to IAM topic.",
      "Implemented pdf generation REST API endpoint using Spring Boot and Thymeleaf for client billing process.",
    ],
  },
];
