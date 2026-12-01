/**
 * Reserved space for an interactive demo on a project page.
 *
 * Until the demo exists it shows the poster image with a "coming soon" note,
 * at the same 16:9 size the demo will use, so swapping in the real component
 * later does not shift the page layout. Pass the demo as `children` to replace
 * the placeholder.
 */
function DemoSlot({ poster, label = "Interactive demo", note, href, linkText = "View source", children }) {
  return (
    <figure className="my-6 sm:my-8 -mx-4 sm:mx-0">
      <div className="relative aspect-video w-full overflow-hidden sm:rounded-2xl bg-black shadow-xl ring-1 ring-black/10 dark:ring-white/10">
        {children ?? (
          <>
            {poster && (
              <img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
            )}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-t from-black/70 via-black/30 to-transparent">
              <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-white/40 text-white/90">
                Coming soon
              </span>
              <p className="font-mono font-bold text-lg sm:text-2xl text-white">{label}</p>
              {note && <p className="max-w-md text-sm sm:text-base text-white/80">{note}</p>}
              {href && (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-amber-300 underline hover:text-amber-200 transition-colors"
                >
                  {linkText} →
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </figure>
  );
}

export default DemoSlot;
