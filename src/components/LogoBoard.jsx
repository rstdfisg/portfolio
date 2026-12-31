import { LuCode, LuChartScatter, LuAtom } from "react-icons/lu";
import { SiGo, SiKubernetes, SiLangchain, SiNatsdotio, SiRabbitmq, SiTypescript } from "react-icons/si";

import azure from "../assets/logo/1Azure.svg";
import cpp from "../assets/logo/2cpp.svg";
import qt from "../assets/logo/3qt.svg";
import linux from "../assets/logo/4linux.svg";
import git from "../assets/logo/5Git.svg";
import java from "../assets/logo/6Java.svg";
import html from "../assets/logo/7HTML5.svg";
import css from "../assets/logo/8CSS3.svg";
import js from "../assets/logo/9JavaScript.svg";
import docker from "../assets/logo/10docker.svg";
import nodejs from "../assets/logo/11Nodejs.svg";
import reactLogo from "../assets/logo/12React.svg";
import twcss from "../assets/logo/13TailwindCSS.svg";
import fastapi from "../assets/logo/14FastAPI.svg";
import python from "../assets/logo/16Python.svg";
import numpy from "../assets/logo/17NumPy.svg";
import pandas from "../assets/logo/18Pandas.svg";
import sckl from "../assets/logo/19scikit-learn.svg";
import keras from "../assets/logo/20Keras.svg";
import tfflow from "../assets/logo/21TensorFlow.svg";
import pytorch from "../assets/logo/22PyTorch.svg";
import onnx from "../assets/logo/23ONNX-logo.svg";

// Skills grouped by role: software, data science, physics.
// Each tool appears once, in the role where it is used most.
// Items with a `logo` (image) or `icon` (react-icons) show it; items without one (methods, not tools) show a dot.
const GROUPS = [
  {
    icon: LuCode,
    title: "Software",
    blurb: "Building the services, apps, and interfaces around a model.",
    items: [
      { name: "Python", logo: python },
      { name: "C++", logo: cpp },
      { name: "Go", icon: SiGo },
      { name: "JavaScript", logo: js },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Java", logo: java },
      { name: "React", logo: reactLogo },
      { name: "Node.js", logo: nodejs },
      { name: "FastAPI", logo: fastapi },
      { name: "RabbitMQ", icon: SiRabbitmq },
      { name: "NATS", icon: SiNatsdotio },
      { name: "Qt", logo: qt },
      { name: "HTML", logo: html },
      { name: "CSS", logo: css },
      { name: "TailwindCSS", logo: twcss },
      { name: "Docker", logo: docker },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "Azure", logo: azure },
      { name: "Linux", logo: linux },
      { name: "Git", logo: git },
    ],
  },
  {
    icon: LuChartScatter,
    title: "Data science and ML",
    blurb: "Turning data into models, from exploration to deployment.",
    items: [
      { name: "NumPy", logo: numpy },
      { name: "Pandas", logo: pandas },
      { name: "scikit-learn", logo: sckl },
      { name: "PyTorch", logo: pytorch },
      { name: "TensorFlow", logo: tfflow },
      { name: "Keras", logo: keras },
      { name: "ONNX", logo: onnx },
      { name: "LangChain", icon: SiLangchain },
    ],
  },
  {
    icon: LuAtom,
    title: "Physics and scientific computing",
    blurb: "The physics background: modeling a system, then solving it numerically.",
    items: [
      { name: "Physics-based modeling" },
      { name: "Numerical simulation" },
      { name: "PDE solvers" },
      { name: "Spectral methods" },
      { name: "GPU computing (CuPy)" },
      { name: "Verlet integration" },
    ],
  },
];

function SkillChip({ item }) {
  const IconTag = item.icon;
  return (
    <li
      className="inline-flex items-center gap-2 rounded-full border border-line bg-primary-background
        pl-1.5 pr-3 py-1 text-sm text-main-text whitespace-nowrap"
    >
      {item.logo ? (
        <img
          src={item.logo}
          alt=""
          className="size-5 object-contain grayscale opacity-75 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100"
        />
      ) : IconTag ? (
        <IconTag aria-hidden="true" className="size-5 p-0.5 text-gray-text" />
      ) : (
        <span aria-hidden="true" className="size-5 inline-flex items-center justify-center">
          <span className="size-1.5 rounded-full bg-accent" />
        </span>
      )}
      {item.name}
    </li>
  );
}

function LogoBoard() {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {GROUPS.map((group) => {
          const IconTag = group.icon;
          return (
            <section
              key={group.title}
              className="group flex flex-col gap-4 rounded-2xl bg-surface border border-line shadow-sm p-5
                hover:border-accent transition-colors"
            >
              <header className="flex flex-col gap-2">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                  <IconTag size={20} aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-main-text text-lg">{group.title}</h3>
                <p className="text-sm text-gray-text leading-relaxed">{group.blurb}</p>
              </header>
              <ul className="flex flex-wrap gap-2" aria-label={group.title}>
                {group.items.map((item) => (
                  <SkillChip key={item.name} item={item} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default LogoBoard;
