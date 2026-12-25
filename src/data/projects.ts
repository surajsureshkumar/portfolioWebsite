import { Project } from "@/types/types";
export const projects: Project[] = [
  {
    title: "Cachelab",
    techStack: "TypeScript, Shell, JavaScript, CSS",
    githubUrl: "https://github.com/surajsureshkumar/cachelab",
    highlights: [
      "A Next.js 16 project that compares three caching strategies side by side and makes abstract caching behavior visible and testable.",
      "Load tested each strategy using ApacheBench at 3, 5, 10 concurrent users.",
      "11 runnable edge case experiments that recreate the real caching bugs with their fixes side by side, like cross user data leaks, cache keys missing inputs, feature flags frozen and auth data in cached results.",
    ],
  },
];
