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
      "Developed a critical multi-tenant feature for a SaaS application enforcing API-level workspace data isolation across all backend endpoints with server-enforced authorizations for 5,000+ users, covered by Playwright E2E tests.",
      "Integrated Zoom Contact Center webhooks to store 500+ of daily Zoom attribution call and life-cycle event data to Google BigQuery, secured with Zoom CRC validation and HMAC-SHA256 signature verification.",
      "Designed dbt snapshot data pipeline on Linux VPS to capture historical changes in ERP-sales/CRM-data written to main SQL Server with automated data-quality alert emails sent to stakeholders via n8n workflow.",
      "Prototyped a caching application for team members to demonstrate the use of caching for production Next.js applications comparing no-cache, use-cache, react-cache; usage of each and performance improvement.",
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
      "Contributed to the 0-to-1 build of a non-profit platform connecting people with resources and volunteer help, owning Spring Boot REST APIs and frontend test coverage with Jest and Playwright.",
      "Shipped breadcrumbs feature using React, improving website navigation and user experience.",
      "Built comments features on help requests using Spring Boot REST APIs and React, where users could like, dislike and reply to comments.",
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
      "Implemented and maintained REST API endpoints using Node.js and Firebase Cloud Functions for a ride sharing mobile application serving 2,000+ users in Nigeria.",
      "Authored LLD and HLD technical documentation for projects aiding developers and stakeholders with the development and design of the applications.",
      "Participated in agile ceremonies such as sprint planning, standups, reviews, and retrospectives to foster team alignment, remove blockers, and continuously improve delivery cadence.",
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
      "Designed and developed REST APIs using Spring Boot, Java and MongoDB for e-commerce application backend microservices infrastructure.",
      "Built event-driven order processing system using AWS SQS & SNS, Java and IAM for fault-tolerant message delivery and system decoupling.",
    ],
  }
];
