const paths = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  arrow: "M5 12h14M13 6l6 6-6 6",
  plus: "M12 5v14M5 12h14",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  shield: "M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5",
  leaf: "M5 19c0-9 5-14 15-14 0 10-5 15-14 15zM5 19l8-8",
  tag: "M3 12V4h8l10 10-8 8zM7.5 8.5h.01",
  clock: "M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  chat: "M4 5h16v11H10l-4 4v-4H4z",
  heart: "M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z",
  clipboard: "M9 4h6v3H9zM7 5.5H5v15h14v-15h-2M8.5 13l2.5 2.5 4.5-5",
  pause: "M8 5v14M16 5v14",
  play: "M7 4.5v15l12-7.5z",
  pin: "M12 21s-6-5.3-6-10a6 6 0 1112 0c0 4.7-6 10-6 10zM12 11.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
  bolt: "M13 3L5 14h6l-1 7 8-11h-6z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "h-6 w-6", strokeWidth = 2 }: { name: IconName; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={paths[name]} />
    </svg>
  );
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <svg width="110" height="20" viewBox="0 0 110 20" role="img" aria-label="5 out of 5 stars" className={`fill-sun ${className}`}>
      {[0, 22, 44, 66, 88].map((x) => (
        <path key={x} transform={`translate(${x} 0)`} d="M10 1l2.6 5.8 6.4.6-4.8 4.2 1.4 6.2L10 14.6 4.4 17.8l1.4-6.2L1 7.4l6.4-.6z" />
      ))}
    </svg>
  );
}
