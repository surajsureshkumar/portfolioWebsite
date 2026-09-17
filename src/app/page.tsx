import { Box, Stack } from "@mui/material";
import About from "@/components/about/About";
import Projects from "@/components/projects/Projects";
import Education from "@/components/education/Education";
import WorkExperience from "@/components/workExperience/WorkExperience";
import HexagonBackground from "@/components/background/HexagonBackground";

// Home page: everything centered in one column. The photo and bio
// on top, the three modal buttons underneath. The animated hexagon
// grid sits behind everything (zIndex 0) while the content stays
// above it (zIndex 1).
export default function Home() {
  return (
    <>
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
          sx={{ mt: 5 }}
        >
          <Projects />
          <Education />
          <WorkExperience />
        </Stack>
      </Box>
    </>
  );
}
