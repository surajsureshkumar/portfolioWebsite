import { Box } from "@mui/material";
import About from "@/components/about/About";
import ContactDock from "@/components/contact/ContactDock";
import ProjectsSection from "@/components/projects/ProjectsSection";
import EducationSection from "@/components/education/EducationSection";
import WorkExperienceSection from "@/components/workExperience/WorkExperienceSection";
import HexagonBackground from "@/components/background/HexagonBackground";
import LoadingScreen from "@/components/loading/LoadingScreen";
import ResumeSection from "@/components/resume/ResumeSection";
import Reveal from "@/utils/reveal";
import TechStackSection from "@/components/about/TechStackSection";
import SocialDock from "@/components/socials/SocialDock";
import AccessibilityBar from "@/components/themeMode/AccessibilityBar";
import SectionNav from "@/components/navigation/SectionNav";
export default function Home() {
  return (
    <>
      <LoadingScreen />
      <HexagonBackground />
      <AccessibilityBar />
      <SocialDock />
      <ContactDock />
      <SectionNav />
      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          pt: 6,
          pb: 46,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box id="about-me" sx={{ width: "100%", scrollMarginTop: 24 }}>
          <About />
        </Box>
        <Box
          id="work-experience"
          sx={{
            mt: 6,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            scrollMarginTop: 24,
          }}
        >
          <WorkExperienceSection />
        </Box>
        <Box
          id="projects"
          sx={{
            mt: 6,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            scrollMarginTop: 24,
          }}
        >
          <ProjectsSection />
        </Box>
        <Reveal id="tech-stack" sx={{ mt: 6, width: "100%", scrollMarginTop: 24 }}>
          <TechStackSection />
        </Reveal>
        <Reveal id="resume" sx={{ mt: 6, width: "100%", scrollMarginTop: 24 }}>
          <ResumeSection />
        </Reveal>
        <Box
          id="education"
          sx={{
            mt: 6,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            scrollMarginTop: 24,
          }}
        >
          <EducationSection />
        </Box>
      </Box>
    </>
  );
}
