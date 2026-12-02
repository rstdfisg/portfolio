import ProjectPage from "../components/ProjectPage";
import SoftBodyDemo from "../components/SoftBodyDemo";
import markdownContent from "../content/project2-content.md?raw";

const slots = {
  demo: <SoftBodyDemo />,
};

function Project2() {
  return <ProjectPage link="/projects/project2" markdown={markdownContent} slots={slots} />;
}

export default Project2;
