import project1img from "../assets/steady_vortex.webp";
import project2img from "../assets/project2.webp";

// Single source for project metadata: the home page cards and the
// project pages (title, tags, GitHub link, previous/next) all read from here.
// Order matters: the first project is the featured card on the home page.
// Set `demo: true` once a project page has a live interactive demo.
export const projects = [
  {
    title: "Vortex Formation in Rotating Bose-Einstein Condensates",
    description:
      "A GPU-accelerated numerical simulation solver for studying quantized vortex dynamics in rotating ultracold quantum gases.",
    image: project1img,
    link: "/projects/project1",
    tags: ["Python", "CuPy", "GPU", "Spectral methods"],
    github: "https://github.com/rstdfisg/simpleBECModel",
  },
  {
    title: "Soft-Body Physics Simulation",
    description:
      "An interactive physics simulator demonstrating soft-body dynamics with Verlet integration. Built with C++ and SFML for real-time visualization of deformable objects.",
    image: project2img,
    link: "/projects/project2",
    tags: ["C++", "SFML", "Verlet integration"],
    github: "https://github.com/rstdfisg/soft-body",
  },
];
