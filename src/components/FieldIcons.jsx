// Simple line icons for the field of each entry (not organisation logos).
// Same style as the Lucide icons used elsewhere: 24×24 grid, 2px round strokes,
// and `currentColor`, so they follow the light/dark theme and hover colors.

function IconBase({ size = 24, children, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

// Silicon wafer: round wafer with the flat edge at the bottom, and a 3×3 grid
// of dies in the middle.
const DIE_POSITIONS = [7.5, 10.5, 13.5];

export function WaferIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M16.12 20A9 9 0 1 0 7.88 20Z" />
      {DIE_POSITIONS.flatMap((y) =>
        DIE_POSITIONS.map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y - 0.5} width="2.6" height="2.6" rx="0.4" fill="currentColor" stroke="none" />
        )),
      )}
    </IconBase>
  );
}

// Electrophysics: an oscillating wave.
export function WaveIcon(props) {
  return (
    <IconBase {...props}>
      <path d="M2 12c2.5-7 4.17-7 6.67 0s4.17 7 6.67 0 4.17-7 6.66 0" />
    </IconBase>
  );
}

// Physics: a Bohr-model atom, nucleus with two circular orbits and electrons.
// (Circular orbits on purpose: the tilted-ellipse atom reads as the React logo.)
export function AtomIcon(props) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="5.5" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="9.5" strokeWidth="1.5" />
      <circle cx="15.9" cy="8.1" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="2.5" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="18.7" cy="18.7" r="1.6" fill="currentColor" stroke="none" />
    </IconBase>
  );
}
