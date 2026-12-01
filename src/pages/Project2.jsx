import ProjectPage from "../components/ProjectPage";
import DemoSlot from "../components/DemoSlot";
import markdownContent from "../content/project2-content.md?raw";
import poster from "../assets/project2.webp";

const slots = {
  demo: (
    <DemoSlot
      poster={poster}
      label="Drag the cloth in your browser"
      note="The C++ simulation is being compiled to WebAssembly so you can pull, pin, and tear the cloth right here."
      href="https://github.com/rstdfisg/soft-body"
    />
  ),
};

function Project2() {
  return <ProjectPage link="/projects/project2" markdown={markdownContent} slots={slots} />;
}

export default Project2;
