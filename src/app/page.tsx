import { Box, Stack } from "@mui/material";
import About from "@/components/about/About";
import ContactDock from "@/components/contact/ContactDock";
import Projects from "@/components/projects/Projects";
import Education from "@/components/education/Education";
import WorkExperienceSection from "@/components/workExperience/WorkExperienceSection";
import HexagonBackground from "@/components/background/HexagonBackground";
import LoadingScreen from "@/components/loading/LoadingScreen";
import ResumeCard from "@/components/resume/ResumeCard";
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
        <Box sx={{ mt: 6, width: "100%", display: "flex", justifyContent: "center" }}>
          <WorkExperienceSection />
        </Box>
        <Box sx={{ mt: 6, width: "100%" }}>
          <TechStackSection />
        </Box>
        <Box sx={{ mt: 6 }}>
          <ResumeCard />
        </Box>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          useFlexGap
          sx={{ mt: 9, flexWrap: "wrap", justifyContent: "center" }}
        >
          <Projects />
          <Education />
        </Stack>
      </Box>
    </>
  );
}
