import ProjectCard from "./ProjectCard";

/**
 * First project: large horizontal featured card.
 * The rest: a 2-column grid. A single leftover project is shown as a
 * horizontal card instead, so it never sits alone in half a row.
 */
function ProjectList({ projects }) {
  const [featured, ...rest] = projects;
  if (!featured) return null;

  return (
    <div className="flex flex-col gap-6">
      <ProjectCard {...featured} layout="horizontal" featured />

      {rest.length === 1 && <ProjectCard {...rest[0]} layout="horizontal" />}

      {rest.length > 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((project) => (
            <ProjectCard key={project.link} {...project} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectList;
