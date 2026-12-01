import IconBadge from "./IconBadge";

// Card for one timeline entry. The date is shown here only on phones;
// from md up the timeline shows it in its own left column.
function TimelineCard({ company, time, title, icon, children }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl bg-surface border border-line shadow-sm p-5 w-full">
      {time && <div className="md:hidden font-mono font-bold text-primary-text mb-2">{time}</div>}
      <div className="flex items-center gap-4">
        {icon && <IconBadge icon={icon} />}
        <div className="flex flex-col gap-1 min-w-0">
          <div className="text-main-text text-base font-semibold leading-normal">{title}</div>
          <div className="text-gray-text text-sm">{company}</div>
        </div>
      </div>
      {children}
    </div>
  );
}

export default TimelineCard;
