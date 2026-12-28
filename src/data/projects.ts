import { Project } from "@/types/types";
export const projects: Project[] = [
  {
    title: "Cachelab",
    techStack: "TypeScript, Shell, JavaScript, CSS",
    githubUrl: "https://github.com/surajsureshkumar/cachelab",
    highlights: [
      "Compared no caching, React cache(), and Next.js use cache with 30-second ApacheBench runs, recording median latencies of 1,198 ms, 1,199 ms, and 269 ms at three concurrent clients.",
      "Used Next.js actions with cacheTag and updateTag to invalidate product and feature-flag data after mutations, and created reproducible stale-data cases for missed invalidation.",
      "Tracked cache calls, misses, and fetch times, then visualized hit rates over the last 100 calls in an SVG chart.",
      "Added Clerk route protection and organization roles, and handled session revocation when users returned after a server restart.",
    ],
  },
];
