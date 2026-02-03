import { Link } from "react-router-dom";

function ProjectCard({ title, description, image, link }) {
  return (
    <Link to={link} className="block group h-full">
      <div className="bg-white/5 backdrop-blur-sm backdrop-saturate-120 rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl ring-1 ring-black/5 dark:shadow-blue-800/10 hover:border-white/20 transition-all duration-300 hover:shadow-2xl hover:scale-105 h-full flex flex-col">
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-main-text mb-3 min-h-[3.5rem]">{title}</h3>
          <p className="text-gray-text text-sm mb-4 line-clamp-2 flex-grow">
            {description}
          </p>
          <div className="flex justify-end mt-auto">
            <span className="text-sm text-primary-text group-hover:text-main-text transition-colors">
              View →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
