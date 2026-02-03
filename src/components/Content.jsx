import { TypeAnimation } from "react-type-animation";
import { Routes, Route, Link } from "react-router-dom";
import { IoLogoGithub, IoLogoLinkedin } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaOrcid } from "react-icons/fa6";

import headLogo from "../assets/rstdfisg.webp";
import judyPhoto from "../assets/judy.webp";
import project1img from "../assets/steady_vortex.webp"
import project2img from "../assets/project2.webp";

import LogoBoard from "./LogoBoard";
import Timeline from "./Timeline";
import Header from "./Myheader";
import ProjectCard from "./ProjectCard";

function Content() {
  return (
    <div className={`bg-transparent flex flex-col max-w-7xl overflow-hidden`}>
      <Header subPage={false} />

      <div className="h-40 sm:h-72 w-fit invisible"></div>

      <div className="grid gap-64 ml-2 mr-2">
        <section className="flex flex-col gap-36 w-full sm:gap-0 sm:grid sm:grid-cols-8">
          <div className="flex flex-col items-center col-span-3 p-1 gap-4 m-1">
            <div
              style={{
                boxShadow: "0px 0px 5px 1px #fff",
              }}
              className="p-1 aspect-square bg-white/50 rounded-full backdrop-blur-sm m-1 max-w-48"
            >
              <div className="overflow-hidden rounded-full">
                <img src={headLogo} alt="" className="scale-100 brightness-100 pointer-events-none" />
              </div>
            </div>
            <div className="font-mono tracking-tighter font-bold text-main-text text-4xl">Yu MengZhe</div>
            <div className="font-mono tracking-tighter font-bold text-primary-text text-base">
              Senior AI/ML engineer
            </div>
            <div className="flex flex-wrap gap-2 justify-around">
              <a
                href="mailto:rstdfisg@gmail.com"
                className="rounded-full text-primary-text hover:scale-120 transition-all"
              >
                <MdEmail size={35} />
              </a>
              <a
                href="https://github.com/rstdfisg"
                target="_black"
                className="rounded-full text-primary-text hover:scale-120 transition-all"
              >
                <IoLogoGithub size={35} />
              </a>
              <a
                href="https://www.linkedin.com/in/mengzhe-yu-bigfish/"
                target="_black"
                className="rounded-full text-primary-text hover:scale-120 transition-all"
              >
                <IoLogoLinkedin size={35} />
              </a>
              <a
                href="https://orcid.org/0000-0002-6096-8086"
                target="_black"
                className="rounded-full text-primary-text hover:scale-120 transition-all"
              >
                <FaOrcid size={35} />
              </a>
            </div>
          </div>

          <div className="col-span-5 flex flex-col overflow-hidden gap-2 sm:justify-center">
            <p
              style={{
                fontSize: "2em",
              }}
              className={`p-1 truncate font-mono font-bold text-4xl
               w-fit text-transparent bg-clip-text
              bg-linear-to-r from-cyan-500 via-sky-600 to-indigo-700
              dark:from-cyan-300 dark:via-blue-400 dark:to-indigo-400`}
            >
              About
            </p>
            <div className="p-1 overflow-hidden">
              <TypeAnimation
                sequence={[
                  "I am a software developer", // Types 'One's
                  1000, // Waits 1s
                  "I am a ...", // Deletes 'One' and types 'Two'
                  1000, // Waits 2s
                  "I am a machine learning developer.", // Types 'Three' without deleting 'Two'
                  1000,
                  "I am a machine learning developer..",
                  500,
                  "I am a machine learning developer...",
                  500,
                  "I am a machine learning developer....",
                  5000,
                  () => {
                    console.debug("Sequence completed");
                  },
                ]}
                wrapper="span"
                cursor={true}
                repeat={20}
                style={{
                  fontSize: "1em",
                  display: "inline-block",
                }}
                className="text-main-text"
              />
            </div>
            <div className="p-1 text-gray-700 dark:text-white">
              <p>
                I'm a former AI/ML developer at TSMC. I worked on training machine learning models, developing
                physics-based models, and running numerical simulations. In addition, I built end-to-end web
                features—from backend services to frontend interfaces—that enabled AI and model-driven services for
                semiconductor development and design.
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col items-center" id="Experiences">
          <div className="w-full flex flex-col gap-8">
            <div
              style={{
                fontSize: "2em",
              }}
              className={`p-1 truncate font-mono font-bold text-4xl
                w-fit text-transparent bg-clip-text
                bg-linear-to-r from-cyan-500 via-sky-600 to-indigo-700
                dark:from-cyan-300 dark:via-blue-400 dark:to-indigo-400`}
            >
              Experiences
            </div>

            <div>
              <Timeline />
            </div>
          </div>
        </section>

        <section id="Projects">
          <div className="w-full flex flex-col gap-8">
            <div
              className={`
              p-1 font-mono font-bold text-4xl
              w-fit text-transparent bg-clip-text
              bg-gradient-to-r from-cyan-500 via-sky-600 to-indigo-700
              dark:from-cyan-300 dark:via-blue-400 dark:to-indigo-400
              `}
            >
              Projects
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
              <ProjectCard
                title="Vortex Formation in Rotating Bose-Einstein Condensates"
                description="A GPU-accelerated numerical simulation solver for studying quantized vortex dynamics in rotating ultracold quantum gases."
                image={project1img}
                link="/projects/project1"
              />
              <ProjectCard
                title="Soft-Body Physics Simulation"
                description="An interactive physics simulator demonstrating soft-body dynamics with Verlet integration. Built with C++ and SFML for real-time visualization of deformable objects."
                image={project2img}
                link="/projects/project2"
              />
              {/* <ProjectCard
                title="Cloud Infrastructure Automation"
                description="Automated deployment and management system for cloud infrastructure. Streamlines DevOps workflows with one-click deployments, automated scaling, and comprehensive monitoring. Supports multiple cloud providers and reduces operational overhead significantly."
                image={judyPhoto}
                link="/projects/project3"
              /> */}
            </div>
          </div>
        </section>

        <section className="flex flex-col items-center" id="Skills">
          <div className="w-full flex flex-col gap-8">
            <div
              className={`
              p-1 font-mono font-bold text-4xl 
              w-fit text-transparent bg-clip-text
              bg-gradient-to-r from-cyan-500 via-sky-600 to-indigo-700
              dark:from-cyan-300 dark:via-blue-400 dark:to-indigo-400
              `}
            >
              Skills
            </div>

            <div>
              <LogoBoard />
            </div>
          </div>
        </section>

        <section className="flex flex-wrap w-full truncate justify-center gap-4" id="Judy">
          <div className="overflow-hidden rounded-4xl p-1 max-w-56">
            <img
              src={judyPhoto}
              alt=""
              className="translate-y-12 -translate-x-8 scale-150 pointer-events-none object-contain"
            />
          </div>
          <div className="col-span-2 flex flex-col gap-2 justify-center min-w-0">
            <div className="flex flex-col">
              <p className="font-bold text-main-text text-base"> My name is Judy !!</p>
              <p className="text-main-text text-base"> Nice to meet you. Please feed me ♥︎♥︎</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Content;
