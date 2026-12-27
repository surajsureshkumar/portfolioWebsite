import { Box } from "@mui/material";
import About from "@/components/about/About";
import ContactDock from "@/components/contact/ContactDock";
import ContactSection from "@/components/contact/ContactSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import EducationSection from "@/components/education/EducationSection";
import WorkExperienceSection from "@/components/workExperience/WorkExperienceSection";
import HexagonBackground from "@/components/background/HexagonBackground";
import LoadingScreen from "@/components/loading/LoadingScreen";
import ResumeSection from "@/components/resume/ResumeSection";
import TechStackSection from "@/components/about/TechStackSection";
import SocialDock from "@/components/socials/SocialDock";
import AccessibilityBar from "@/components/themeMode/AccessibilityBar";
import SectionNav from "@/components/navigation/SectionNav";
import GetInTouchButton from "@/components/contact/GetInTouchButton";
export default function Home() {
  return (
    <>
      <LoadingScreen />
      <HexagonBackground />
      <AccessibilityBar />
      <SectionNav />
      <GetInTouchButton />
      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2, lg: "calc(var(--section-nav-right, 208px) + 24px)" },
          containerType: "inline-size",
          pt: { xs: 10, lg: 6 },
          pb: { xs: 6, lg: 20 },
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
        <Box id="tech-stack" sx={{ mt: 6, width: "100%", scrollMarginTop: 24 }}>
          <TechStackSection />
        </Box>
        <Box id="resume" sx={{ mt: 6, width: "100%", scrollMarginTop: 24 }}>
          <ResumeSection />
        </Box>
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
        <ContactSection />
      </Box>
      <Box
        sx={{
          position: { xs: "relative", lg: "static" },
          zIndex: { xs: 1, lg: "auto" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          px: 2,
          pb: { xs: 12, lg: 0 },
        }}
      >
        <SocialDock />
        <ContactDock />
      </Box>
    </>
  );
}
