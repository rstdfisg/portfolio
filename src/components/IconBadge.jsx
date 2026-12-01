// Square badge holding a field icon (see FieldIcons.jsx) next to a timeline
// entry. Field icons are used instead of organisation logos on purpose.
function IconBadge({ icon }) {
  const IconTag = icon;
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-line bg-primary-background text-primary-text"
    >
      <IconTag size={24} />
    </span>
  );
}

export default IconBadge;
