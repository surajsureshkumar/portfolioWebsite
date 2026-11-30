import { Box } from "@mui/material";
import About from "@/components/about/About";
import ContactDock from "@/components/contact/ContactDock";
import Projects from "@/components/projects/Projects";
import EducationSection from "@/components/education/EducationSection";
import WorkExperienceSection from "@/components/workExperience/WorkExperienceSection";
import HexagonBackground from "@/components/background/HexagonBackground";
import LoadingScreen from "@/components/loading/LoadingScreen";
import ResumeSection from "@/components/resume/ResumeSection";
import Reveal from "@/utils/reveal";
import TechStackSection from "@/components/about/TechStackSection";
import SocialDock from "@/components/socials/SocialDock";
import AccessibilityBar from "@/components/themeMode/AccessibilityBar";
export default function Home() {
  return (
    <>
      <LoadingScreen />
      <HexagonBackground />
      <AccessibilityBar />
      <SocialDock />
      <ContactDock />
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
        <About />
        <Box
          sx={{
            mt: 6,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <WorkExperienceSection />
        </Box>
        <Reveal sx={{ mt: 6, width: "100%" }}>
          <TechStackSection />
        </Reveal>
        <Reveal sx={{ mt: 6, width: "100%" }}>
          <ResumeSection />
        </Reveal>
        <Box
          sx={{
            mt: 6,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <EducationSection />
        </Box>
        <Reveal
          sx={{
            mt: 9,
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            justifyContent: "center",
          }}
        >
          <Projects />
        </Reveal>
      </Box>
    </>
  );
}
