import { projects } from "../data/projects";

import LogoBoard from "./LogoBoard";
import Timeline from "./Timeline";
import Header from "./Myheader";
import Hero from "./Hero";
import ProjectList from "./ProjectList";
import SectionTitle from "./SectionTitle";

function Content() {
  return (
    <div className={`bg-transparent flex flex-col max-w-7xl overflow-hidden`}>
      <Header subPage={false} />

      <div className="h-24 sm:h-40 w-fit invisible"></div>

      <div className="grid gap-28 sm:gap-40 mx-3 sm:mx-4">
        <Hero />

        <section id="Projects">
          <div className="w-full flex flex-col gap-8">
            <SectionTitle>Projects</SectionTitle>
            <ProjectList projects={projects} />
          </div>
        </section>

        <section className="flex flex-col items-center" id="Experiences">
          <div className="w-full flex flex-col gap-8">
            <SectionTitle>Experiences</SectionTitle>
            <Timeline />
          </div>
        </section>

        <section className="flex flex-col items-center" id="Skills">
          <div className="w-full flex flex-col gap-8">
            <SectionTitle>Skills</SectionTitle>

            <div>
              <LogoBoard />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Content;
