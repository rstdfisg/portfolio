import { useEffect } from "react";
import { Link } from "react-router-dom";
import { IoLogoGithub } from "react-icons/io";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

import Header from "./Myheader";
import MarkdownReader from "./MarkdownReader";
import { projects } from "../data/projects";

const SITE_TITLE = "Meng-Zhe Yu · AI/ML Engineer";

// The page renders the title from project data, so drop the Markdown's own "# Title" line.
function stripLeadingH1(markdown) {
  return markdown.replace(/^\s*#\s+[^\n]*\n/, "");
}

function NeighborLink({ project, direction }) {
  if (!project) return <div className="hidden sm:block" />;
  const next = direction === "next";
  return (
    <Link
      to={project.link}
      className={`group flex flex-col gap-1 rounded-2xl bg-surface border border-line shadow-sm p-5
        hover:border-accent transition-colors ${next ? "sm:items-end sm:text-right sm:col-start-2" : ""}`}
    >
      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-gray-text">
        {next ? (
          <>
            Next project <LuArrowRight aria-hidden="true" />
          </>
        ) : (
          <>
            <LuArrowLeft aria-hidden="true" /> Previous project
          </>
        )}
      </span>
      <span className="font-semibold text-main-text group-hover:text-accent-text transition-colors">
        {project.title}
      </span>
    </Link>
  );
}

/**
 * Shared layout for project pages: back link, title, tags and GitHub link,
 * the Markdown write-up, then previous/next project navigation.
 * `link` must match an entry in src/data/projects.js.
 */
function ProjectPage({ link, markdown, slots }) {
  const index = projects.findIndex((p) => p.link === link);
  const project = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} · Meng-Zhe Yu`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [project]);

  return (
    <div className="bg-transparent flex flex-col items-center w-full max-w-7xl mx-auto">
      <div className="h-20 sm:h-32 w-fit invisible"> </div>
      <Header subPage={true} title={project?.short} />

      <article className="w-full max-w-3xl px-4 sm:px-6">
        <Link
          to="/#Projects"
          className="inline-flex items-center gap-1.5 text-sm font-mono text-gray-text hover:text-accent-text transition-colors"
        >
          <LuArrowLeft aria-hidden="true" /> Back to projects
        </Link>

        {project && (
          <header className="mt-4 mb-2 flex flex-col gap-4">
            {project.sideProject && (
              <p className="font-mono text-xs uppercase tracking-widest text-accent-text -mb-2">Side project</p>
            )}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug text-main-text">
              {project.title}
              <span className="text-accent">.</span>
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {project.tags.map((tag) => (
                  <li key={tag} className="text-xs font-mono px-2.5 py-1 rounded-full bg-accent-soft text-accent-text">
                    {tag}
                  </li>
                ))}
              </ul>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-full
                    border border-line bg-surface text-main-text hover:border-accent transition-colors"
                >
                  <IoLogoGithub aria-hidden="true" size={16} /> Source on GitHub
                </a>
              )}
            </div>
          </header>
        )}

        <MarkdownReader content={project ? stripLeadingH1(markdown) : markdown} slots={slots} />

        {(prev || next) && (
          <nav
            aria-label="More projects"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-16 pt-8 border-t border-line"
          >
            <NeighborLink project={prev} direction="prev" />
            <NeighborLink project={next} direction="next" />
          </nav>
        )}
      </article>
    </div>
  );
}

export default ProjectPage;
