import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";

import Header from "../components/Myheader";
import { projects } from "../data/projects";

const SITE_TITLE = "Meng-Zhe Yu · AI/ML Engineer";

// Shown for any URL that doesn't match a route.
function NotFound() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = `Page not found · Meng-Zhe Yu`;
    return () => {
      document.title = SITE_TITLE;
    };
  }, []);

  return (
    <div className="bg-transparent flex flex-col items-center w-full max-w-7xl mx-auto">
      <div className="h-20 sm:h-32 w-fit invisible"> </div>
      <Header subPage={true} />

      <main className="w-full max-w-2xl px-4 sm:px-6 flex flex-col items-center text-center gap-6 min-h-[60vh] justify-center">
        <img src="/fish.svg" alt="" className="w-28 sm:w-36 fish-move" />

        <p className="font-mono font-bold text-6xl sm:text-7xl text-main-text">
          404<span className="text-accent">.</span>
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-main-text">This page swam away</h1>
        <p className="text-gray-text leading-relaxed">
          There's nothing at{" "}
          <code className="font-mono text-main-text bg-gray-text/10 px-1.5 py-0.5 rounded break-all">{pathname}</code>.
          It may have moved, or the link may have a typo.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold
              bg-main-text text-primary-background hover:bg-accent hover:text-slate-900 transition-colors"
          >
            <LuArrowLeft aria-hidden="true" /> Back to home
          </Link>
          <Link
            to="/#Projects"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold
              border border-line bg-surface text-main-text hover:border-accent transition-colors"
          >
            See projects
          </Link>
        </div>

        <nav aria-label="Projects" className="pt-6 w-full">
          <p className="font-mono text-xs uppercase tracking-widest text-gray-text mb-3">Or jump to a project</p>
          <ul className="flex flex-col gap-2">
            {projects.map((p) => (
              <li key={p.link}>
                <Link
                  to={p.link}
                  className="block rounded-xl border border-line bg-surface px-4 py-3 text-main-text font-semibold
                    hover:border-accent hover:text-accent-text transition-colors"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </div>
  );
}

export default NotFound;
