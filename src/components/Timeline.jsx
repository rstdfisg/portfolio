import { LuBriefcase, LuGraduationCap } from "react-icons/lu";
import TimelineCard from "./TimelineCard";
import IconBadge from "./IconBadge";
import { WaferIcon, WaveIcon, AtomIcon } from "./FieldIcons";

// Newest first. `icon` is a field icon from FieldIcons.jsx shown next to each
// entry (a picture of the field, not the organisation's logo). An entry with `placeholder: true`
// shows only its dates and a "details coming soon" note.
const works = [
  {
    time: "Apr 2026 - Present",
    current: true,
    placeholder: true,
  },
  {
    time: "2022 - 2025",
    title: "Senior AI/ML engineer",
    company: "Taiwan Semiconductor Manufacturing Company (TSMC) | Hsinchu, Taiwan",
    icon: WaferIcon,
    description: [
      "Designed and implemented an end-to-end LLM pipeline covering data ingestion, retrieval integration, and custom prompt optimization, resulting in a 1.25× improvement in document and report summarization speed.",
      "Pioneered physics-based AI modeling combined with hybrid optimization to address inverse design challenges in 1.4 nm semiconductor process development.",
    ],
  },
];

const degrees = [
  {
    time: "2019 - 2021",
    title: "M.S. in Electrophysics",
    school: "National Chiao Tung University (NCTU) | Hsinchu, Taiwan",
    icon: WaveIcon,
  },
  {
    time: "2015 - 2019",
    title: "B.S. in Physics",
    school: "National Chung Hsing University (NCHU) | Taichung, Taiwan",
    icon: AtomIcon,
  },
];

function GroupTitle({ icon, children }) {
  const IconTag = icon;
  return (
    <div className="flex flex-row items-center gap-3 mb-6">
      <span className="inline-flex size-9 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
        <IconTag size={20} aria-hidden="true" />
      </span>
      <h3 className="text-main-text text-2xl font-semibold">{children}</h3>
    </div>
  );
}

/*
 * One vertical timeline. From md up the date sits in a left column, then the
 * line with a dot, then the card. On phones the date moves inside the card.
 */
function Timeline() {
  return (
    <div className="flex flex-col gap-16 w-full max-w-5xl">
      <div>
        <GroupTitle icon={LuBriefcase}>Work</GroupTitle>
        <ol className="relative">
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[7px] md:left-[calc(10.5rem+1.5rem+7px)] w-0.5 bg-line"
          />
          {works.map((item) => (
            <li
              key={item.time}
              className="relative grid grid-cols-[1rem_1fr] md:grid-cols-[10.5rem_1rem_1fr] gap-x-4 md:gap-x-6 pb-8 last:pb-0"
            >
              <p className="hidden md:block text-right font-mono font-bold text-primary-text pt-4 whitespace-nowrap">{item.time}</p>
              <span
                aria-hidden="true"
                className={`relative z-10 mt-5 size-4 rounded-full border-[3px] border-accent
                  ${item.current ? "bg-accent" : "bg-primary-background"}`}
              />
              {item.placeholder ? (
                <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-line p-5">
                  <div className="flex items-center gap-3">
                    <span className="md:hidden font-mono font-bold text-primary-text">{item.time}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2 py-0.5 rounded-full bg-accent-soft text-accent-text">
                      <span className="size-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                      Now
                    </span>
                  </div>
                  <p className="text-gray-text text-sm">Details coming soon.</p>
                </div>
              ) : (
                <TimelineCard time={item.time} title={item.title} company={item.company} icon={item.icon}>
                  <ul className="list-disc list-outside pl-4 pt-2 space-y-1.5 text-main-text text-sm sm:text-[15px] leading-relaxed">
                    {item.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </TimelineCard>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div>
        <GroupTitle icon={LuGraduationCap}>Education</GroupTitle>
        <ul className="flex flex-col gap-3 lg:pl-[calc(10.5rem+1.5rem)]">
          {degrees.map((d) => (
            <li
              key={d.title}
              className="flex items-center gap-4 rounded-2xl bg-surface border border-line shadow-sm px-4 py-3"
            >
              <IconBadge icon={d.icon} />
              <div className="flex flex-col lg:flex-row lg:items-baseline gap-x-4 gap-y-0.5 grow min-w-0">
                <span className="font-semibold text-main-text lg:whitespace-nowrap">{d.title}</span>
                <span className="text-gray-text text-sm lg:ml-auto lg:text-right lg:whitespace-nowrap">{d.school}</span>
                <span className="font-mono font-bold text-primary-text text-sm lg:order-first lg:w-32 shrink-0 whitespace-nowrap">
                  {d.time}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Timeline;
