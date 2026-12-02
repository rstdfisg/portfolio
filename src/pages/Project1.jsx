import ProjectPage from "../components/ProjectPage";
import DemoSlot from "../components/DemoSlot";
import DataTable from "../components/DataTable";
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
  // Measured time per step. Replace each null with the measured value (e.g. "12.4"),
  // and fill in the GPU model in the caption.
  benchmark: (
    <DataTable
      columns={["Grid size", "CPU (ms per step)", "GPU (ms per step)", "Speedup"]}
      rows={[
        ["256 × 256", null, null, null],
        ["512 × 512", null, null, null],
        ["1024 × 1024", null, null, null],
      ]}
      caption="To be added: measured time per step on the CPU and on the GPU. GPU model: to be added."
    />
  ),
  // Reserved for an interactive time slider over simulation snapshots.
  timeline: (
    <DemoSlot
      poster={poster}
      label="Scrub through the simulation"
      note="An interactive timeline is planned here: drag a slider to watch vortices appear at the edge and settle into a lattice, with density and phase side by side."
    />
  ),
};

function Project1() {
  return <ProjectPage link="/projects/project1" markdown={markdownContent} slots={slots} />;
}

export default Project1;
