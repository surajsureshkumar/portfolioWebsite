import { Box, Stack } from "@mui/material";
import About from "@/components/about/About";
import AboutMe from "@/components/aboutMe/AboutMe";
import Contact from "@/components/contact/Contact";
import Projects from "@/components/projects/Projects";
import Education from "@/components/education/Education";
import WorkExperience from "@/components/workExperience/WorkExperience";
import Certifications from "@/components/certifications/Certifications";
import HexagonBackground from "@/components/background/HexagonBackground";
import LoadingScreen from "@/components/loading/LoadingScreen";

// Home page: everything centered in one column. The photo and bio
// on top, the modal buttons underneath. The animated hexagon
// grid sits behind everything (zIndex 0) while the content stays
// above it (zIndex 1).
export default function Home() {
  return (
    <>
      {/* The splash belongs to this page, not the layout: error pages
          should appear at once rather than after an intro. */}
      <LoadingScreen />
      <HexagonBackground />
      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          py: 6,
          position: "relative",
          zIndex: 1,
        }}
      >
        <About />
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          // useFlexGap keeps the spacing correct once a row wraps,
          // which it does on narrower screens now there are four.
          useFlexGap
          sx={{ mt: 5, flexWrap: "wrap", justifyContent: "center" }}
        >
          <AboutMe />
          <Projects />
          <Education />
          <WorkExperience />
          <Certifications />
          <Contact />
        </Stack>
      </Box>
    </>
  );
}
