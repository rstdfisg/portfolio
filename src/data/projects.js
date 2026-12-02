import project1img from "../assets/bec-cover.webp";
import project2img from "../assets/softbody-cover.webp";

// Single source for project metadata: the home page cards and the
// project pages (title, tags, GitHub link, previous/next) all read from here.
// Order matters: the first project is the featured card on the home page.
// Set `demo: true` once a project page has a live interactive demo.
// Set `sideProject: true` for small, curiosity-driven experiments.
// `short` is the name shown in the header on the project's own page.
export const projects = [
  {
    title: "Vortex Formation in Rotating Bose-Einstein Condensates",
    short: "BEC vortex lattice",
    description:
      "A GPU-accelerated numerical simulation solver for studying quantized vortex dynamics in rotating ultracold quantum gases.",
    image: project1img,
    link: "/projects/project1",
    tags: ["Python", "CuPy", "MLX", "GPU", "Spectral methods"],
    github: "https://github.com/rstdfisg/bec-vortex-lattice",
    demo: true,
  },
  {
    title: "Soft-Body Physics Simulation",
    short: "Soft-body cloth",
    description:
      "A weekend experiment in how games make cloth move: points, sticks, and Verlet integration. Written in C++ with SFML, with a playable version right on the page.",
    image: project2img,
    link: "/projects/project2",
    tags: ["C++", "SFML", "Verlet integration"],
    github: "https://github.com/rstdfisg/soft-body",
    demo: true,
    sideProject: true,
  },
];
