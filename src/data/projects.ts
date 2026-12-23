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
  {
    title: "ProcDash",
    techStack: "Python, JavaScript, CSS, HTML, Shell, Docker",
    githubUrl: "https://github.com/surajsureshkumar/ProcDash",
    highlights: [
      "A read-only system process dashboard (unlike any other) for Linux, built with CachyOS / Arch in mind (Debian and Ubuntu work too). It lists every process on the machine and tells you, per process: what it does and who owns it.",
      "Implemented a parser for the pacman and dpkg package databases which reads the files on disk instead of calling package manager. It labels each process, if it's an OS package, an AUR or hand-built package, or software not installed by any package. Results are cached and only rescanned when the package database changes.",
      "Seven checks that flag processes worth a closer look for the naked eye, such as binaries running from /tmp or from memory only, executables deleted while still running, and normal processes named like kernel threads.",
    ],
  },
];
