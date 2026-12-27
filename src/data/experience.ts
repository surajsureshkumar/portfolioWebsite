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
      "Added workspace-level data isolation to the TypeScript APIs, with permission checks on both the server and UI, for a platform serving 5,500+ users.",
      "Used server-side rendering to cut the internal project-planning page's load time from 530 ms to 205 ms.",
      "Set up a BigQuery pipeline for Zoom Contact Center webhooks and lead-attribution data. It backfilled legacy call records and processed 500+ new calls a day.",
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
      "Built Spring Boot APIs and React components for a nonprofit platform where people can request food, housing, and medical assistance.",
      "Added threaded comments to user help requests, including replies, likes, and dislikes, using Spring Boot and React.",
      "Wrote JUnit and Mockito tests for the REST APIs and fixed edge cases before roll-out.",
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
      "Built ride-booking REST APIs and added Stripe payment support using Node.js and Firebase Cloud Functions for a ride-sharing app serving 2,000+ commuters in Nigeria.",
      "Prepared HLD and LLD documentation for ride-sharing and B2B mandate-management applications, and took part in design reviews with senior developers and the CTO.",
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
    ],
  },
];
