// Section heading: solid text with an amber dot. The gradient is kept for the name only.
function SectionTitle({ children }) {
  return (
    <h2 className="p-1 w-fit font-mono font-bold text-3xl sm:text-4xl text-main-text">
      {children}
      <span className="text-accent">.</span>
    </h2>
  );
}

export default SectionTitle;
