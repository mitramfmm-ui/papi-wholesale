const paths = {
  paw: null, // filled shape, drawn separately
  truck: (
    <>
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  tag: (
    <>
      <path d="M3 12V4h8l10 10-8 8z" />
      <circle cx="7.5" cy="8.5" r="1.5" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  headset: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3h9l4 4v14H6z" />
      <path d="M14 3v5h5M9 13h7M9 17h5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l-1 12H6z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  download: <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  arrowsUp: <path d="M8 20V6M5 9l3-3 3 3M16 20V6M13 9l3-3 3 3" />,
} as const;

export type IconName = keyof typeof paths;

type Props = { name: IconName; size?: number; className?: string };

/** Decorative icon (always aria-hidden — give the parent control the accessible name). */
export function Icon({ name, size, className }: Props) {
  const style = size ? { width: size, height: size } : undefined;
  if (name === "paw") {
    return (
      <svg className={`i-paw ${className ?? ""}`} viewBox="0 0 24 24" aria-hidden="true" style={style}>
        <circle cx="6" cy="9" r="2.2" />
        <circle cx="10" cy="5.5" r="2.2" />
        <circle cx="14" cy="5.5" r="2.2" />
        <circle cx="18" cy="9" r="2.2" />
        <path d="M12 11c3 0 6 3.5 6 6.5 0 2-1.6 3-3.2 3-1.2 0-1.8-.6-2.8-.6s-1.6.6-2.8.6C7.6 20.5 6 19.5 6 17.5 6 14.5 9 11 12 11z" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      {paths[name]}
    </svg>
  );
}
