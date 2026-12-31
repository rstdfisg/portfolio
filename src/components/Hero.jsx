import { IoLogoGithub, IoLogoLinkedin } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaOrcid } from "react-icons/fa6";
import { LuArrowDown, LuAtom, LuCpu, LuWaypoints } from "react-icons/lu";

import headLogo from "../assets/rstdfisg.webp";

// ---------------------------------------------------------------------------
// Hero copy. A big-picture introduction: what you care about and how you work,
// not a résumé. Edit freely; the layout below only reads from these values.
// ---------------------------------------------------------------------------
const HERO = {
  eyebrow: "Physics × Machine Learning",
  name: "Meng-Zhe Yu",
  role: "AI/ML engineer",
  headline: "Building models that understand the physics behind the data.",
  intro:
    "I started out in physics and moved into machine learning, and I still think like a physicist: start from how the system really works, then let data fill in what the equations can't. I enjoy the space between the two, where simulation, numerical methods, and learning meet.",
  focus: [
    {
      icon: LuAtom,
      title: "Physics-informed AI",
      text: "Models grounded in known equations and constraints, so they stay reliable when data is scarce or expensive.",
    },
    {
      icon: LuCpu,
      title: "Simulation and scientific computing",
      text: "Fast, stable numerical solvers, from PDEs on the GPU to real-time physics running in the browser.",
    },
    {
      icon: LuWaypoints,
      title: "From model to product",
      text: "Taking an idea all the way to a tool people can use: data pipelines, services, and the interface on top.",
    },
  ],
};

const SOCIAL = [
  { href: "mailto:rstdfisg@gmail.com", label: "Email", Icon: MdEmail },
  { href: "https://github.com/rstdfisg", label: "GitHub", Icon: IoLogoGithub },
  { href: "https://www.linkedin.com/in/mengzhe-yu-bigfish/", label: "LinkedIn", Icon: IoLogoLinkedin },
  { href: "https://orcid.org/0000-0002-6096-8086", label: "ORCID", Icon: FaOrcid },
];

function Hero() {
  return (
    <section id="About" className="flex flex-col gap-12 sm:gap-16 w-full">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-10 md:gap-16">
        {/* Text */}
        <div className="flex flex-col gap-5 order-2 md:order-1">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-accent-text">{HERO.eyebrow}</p>

          <div className="flex flex-col gap-1">
            <h1
              className={`w-fit font-mono font-bold text-4xl sm:text-5xl leading-[1.2] pb-1
                text-transparent bg-clip-text bg-linear-to-r from-cyan-600 via-blue-600 to-indigo-700
                dark:from-cyan-300 dark:via-blue-400 dark:to-indigo-400`}
            >
              {HERO.name}
            </h1>
            <p className="font-mono font-bold text-primary-text">{HERO.role}</p>
          </div>

          <p className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug text-main-text max-w-3xl">
            {HERO.headline}
          </p>

          <p className="text-base sm:text-lg leading-relaxed text-gray-text max-w-2xl">{HERO.intro}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
            <a
              href="#Projects"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold
                bg-main-text text-primary-background hover:bg-accent hover:text-slate-900 transition-colors"
            >
              See my projects <LuArrowDown aria-hidden="true" />
            </a>
            <ul className="flex items-center gap-4" aria-label="Contact and profiles">
              {SOCIAL.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block rounded-full text-primary-text hover:text-accent-text hover:-translate-y-0.5 transition-all"
                  >
                    <link.Icon size={28} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Avatar */}
        <div className="order-1 md:order-2 justify-self-center">
          <div className="p-1.5 aspect-square rounded-full bg-surface border border-line shadow-sm w-36 sm:w-44 md:w-64">
            <img
              src={headLogo}
              alt="Meng-Zhe Yu avatar illustration"
              className="w-full h-full rounded-full object-cover pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* What I work on */}
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4" aria-label="What I work on">
        {HERO.focus.map((item) => (
          <li key={item.title} className="flex flex-col gap-2 rounded-2xl bg-surface border border-line shadow-sm p-5">
            <span className="inline-flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
              <item.icon size={20} aria-hidden="true" />
            </span>
            <h2 className="font-semibold text-main-text">{item.title}</h2>
            <p className="text-sm leading-relaxed text-gray-text">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Hero;
