import ProjectPage from "../components/ProjectPage";
import DemoSlot from "../components/DemoSlot";
import markdownContent from "../content/project1-content.md?raw";
import poster from "../assets/steady_vortex.webp";

const slots = {
  animation: (
    <DemoSlot
      poster={poster}
      label="Vortex lattice formation"
      note="An animation of the full run is on the way: rotation starts, vortices nucleate at the edge, then settle into a triangular lattice."
      href="https://github.com/rstdfisg/simpleBECModel"
    />
  ),
};

function Project1() {
  return <ProjectPage link="/projects/project1" markdown={markdownContent} slots={slots} />;
}

export default Project1;
