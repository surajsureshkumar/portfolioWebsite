import { WorkExperienceEntry } from "@/types/types";
export const experience: WorkExperienceEntry[] = [
  {
    companyName: "Ksense Technology Group LLC",
    companyLocation: "Salt Lake City, Utah",
    designation: "Mid Level FullStack TypeScript Developer",
    startDate: "January 2026",
    endDate: "July 2026",
    logoUrl: "/logos/ksense.svg",
    companyUrl: "https://ksensetech.com",
    duties: [
      "Contributor and maintainer of production Next.js and custom JS injected Knack applications.",
      "Implemented a Typescript multi-tenant feature, isolating API data to each workspace for all endpoints with server-enforced plus UI permission checks and feature served 5,500+ users.",
      "Set up data pipeline infrastructure and integrated lead attribution API to process Zoom Contact Center webhook call lifecycle, storing 500+ calls daily in Google BigQuery.",
      "Reduced full page load time of project planning page from 530ms to 205ms via server-side rendering.",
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
      "Developed Spring Boot APIs and React.js UI components for a non-profit platform allowing people to request help on food, housing and medical resources.",
      "Built a threaded comments feature for user help requests using Spring Boot and React.js, with likes, dislikes and replies.",
      "Tested REST API endpoints using JUnit and Mockito before pull requests, reported missing edge cases and resolved them.",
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
      "Developed ride-booking REST API endpoints and Stripe payment integration using Firebase Cloud Functions and Node.js for a ride-sharing mobile application for 2,000+ cab commuters in Nigeria.",
      "Contributed to system design meetings with senior developers and the CTO, and wrote HLD and LLD for a ride sharing and B2B mandate management applications.",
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
      "Built an event-driven order processing system using Lambda, SQS and mobile notifications from SNS for users subscribed to an SNS topic.",
      "Implemented PDF generation REST API endpoint using Spring Boot and Thymeleaf HTML templates for billing clients on services.",
      "Designed REST API endpoints using Spring Boot and MongoDB for e-commerce microservices application.",
    ],
  },
];
