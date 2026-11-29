import { Box, Stack } from "@mui/material";
import About from "@/components/about/About";
import ContactDock from "@/components/contact/ContactDock";
import Projects from "@/components/projects/Projects";
import Education from "@/components/education/Education";
import WorkExperience from "@/components/workExperience/WorkExperience";
import HexagonBackground from "@/components/background/HexagonBackground";
import LoadingScreen from "@/components/loading/LoadingScreen";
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
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          useFlexGap
          sx={{ mt: 5, flexWrap: "wrap", justifyContent: "center" }}
        >
          <WorkExperience />
          <Projects />
          <Education />
        </Stack>
      </Box>
    </>
  );
}
