import { Link } from "react-router-dom";

/**
 * Project card.
 * - layout="vertical": image on top (grid cards)
 * - layout="horizontal": image beside the text from md up, stacked on phones
 * - featured: larger title and description, "Featured" label
 * - sideProject: "Side project" label (small, curiosity-driven experiments)
 * - demo: shows a "Live demo" badge on the image
 */
function ProjectCard({
  title,
  description,
  image,
  link,
  tags = [],
  layout = "vertical",
  featured = false,
  demo = false,
  sideProject = false,
}) {
  const horizontal = layout === "horizontal";

  return (
    <Link to={link} className="block group h-full">
      <article
        className={`bg-surface rounded-2xl overflow-hidden border border-line shadow-sm
          hover:border-accent hover:shadow-lg transition-all duration-300 hover:-translate-y-1
          h-full flex flex-col ${horizontal ? "md:flex-row" : ""}`}
      >
        <div
          className={`relative aspect-video overflow-hidden bg-black shrink-0
            ${horizontal ? (featured ? "md:w-3/5 md:aspect-auto md:min-h-80" : "md:w-1/2 md:aspect-auto md:min-h-64") : ""}`}
        >
          <img
            src={image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {demo && (
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-accent text-slate-900">
              <span className="size-1.5 rounded-full bg-slate-900 animate-pulse" aria-hidden="true" />
              Live demo
            </span>
          )}
        </div>

        <div className={`flex flex-col flex-grow ${featured ? "p-6 md:p-8 md:justify-center" : "p-6"}`}>
          {(featured || sideProject) && (
            <p className="font-mono text-xs uppercase tracking-widest text-accent-text mb-2">
              {featured ? "Featured" : "Side project"}
            </p>
          )}
          <h3 className={`font-bold text-main-text mb-3 ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>{title}</h3>
          <p className={`text-gray-text mb-4 ${featured ? "text-base" : "text-sm line-clamp-3 flex-grow"}`}>
            {description}
          </p>
          {tags.length > 0 && (
            <ul className="flex flex-wrap gap-2 mb-4" aria-label="Technologies">
              {tags.map((tag) => (
                <li key={tag} className="text-xs font-mono px-2.5 py-1 rounded-full bg-accent-soft text-accent-text">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          <div className={`flex mt-auto ${featured ? "md:mt-2" : "justify-end"}`}>
            <span className="text-sm font-semibold text-primary-text group-hover:text-accent-text transition-colors">
              {featured ? "Read the write-up →" : "View →"}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export default ProjectCard;
