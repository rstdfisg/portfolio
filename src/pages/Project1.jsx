import ProjectPage from "../components/ProjectPage";
import BecTimeline from "../components/BecTimeline";
import DataTable from "../components/DataTable";
import markdownContent from "../content/project1-content.md?raw";

// Numbers below come from github.com/rstdfisg/bec-vortex-lattice:
//   python -m bec_vortex_lattice bench --backends numpy,mlx --sizes 256,512,1024
//   python -m bec_vortex_lattice simulate --backend mlx --omega <w> --t-end 250
const slots = {
  animation: <BecTimeline />,

  runs: (
    <DataTable
      columns={["Rotation Ω", "First vortices enter", "Vortices at t = 250"]}
      rows={[
        ["0.6", "t ≈ 70", "25"],
        ["0.7", "t ≈ 40", "38"],
        ["0.8", "t ≈ 30", "66"],
      ]}
      caption="Same ground state, grid, and damping for all three runs; only the rotation speed changes."
    />
  ),

  benchmark: (
    <DataTable
      columns={["Grid size", "CPU, NumPy (ms per step)", "GPU, MLX (ms per step)", "Speedup"]}
      rows={[
        ["256 × 256", "1.91", "0.110", "17×"],
        ["512 × 512", "8.39", "0.204", "41×"],
        ["1024 × 1024", "39.4", "0.724", "54×"],
      ]}
      caption="Apple M3 Max, single precision, time per step of the full split-step update, averaged after warm-up."
    />
  ),
};

function Project1() {
  return <ProjectPage link="/projects/project1" markdown={markdownContent} slots={slots} />;
}

export default Project1;
