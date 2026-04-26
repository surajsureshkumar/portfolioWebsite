import "./globals.css";
import Projects from "@/components/projects/Projects";
import Education from "@/components/education/Education";
import WorkExperience from "@/components/workExperience/WorkExperience";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Projects />
        <Education />
        <WorkExperience />
      </body>
    </html>
  );
}
