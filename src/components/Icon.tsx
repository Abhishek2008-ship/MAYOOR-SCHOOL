type IconName =
  | 'flask'
  | 'book'
  | 'field'
  | 'stage'
  | 'brush'
  | 'block'
  | 'arrow'
  | 'arrowUpRight'
  | 'plus'
  | 'close'
  | 'chevronLeft'
  | 'chevronRight'
  | 'menu'
  | 'mail'
  | 'phone'
  | 'pin'
  | 'external'
  | 'check';

/**
 * A single hairline icon set drawn on a 32-unit grid at 1.1px weight —
 * architectural line work rather than filled UI glyphs.
 */
export function Icon({
  name,
  size = 24,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const paths: Record<IconName, React.ReactNode> = {
    flask: (
      <>
        <path d="M12.5 4h7M14.5 4v7.4L8.2 24.2A2 2 0 0 0 10 27h12a2 2 0 0 0 1.8-2.8L17.5 11.4V4" />
        <path d="M10.6 19.4h10.8" />
      </>
    ),
    book: (
      <>
        <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4H27v20.5H7.8A2.8 2.8 0 0 0 5 27.3V6.5Z" />
        <path d="M5 24.5h22M10 9.5h11M10 14h8" />
      </>
    ),
    field: (
      <>
        <rect x="3.5" y="6.5" width="25" height="19" rx="1" />
        <path d="M16 6.5v19M3.5 16h25" />
        <circle cx="16" cy="16" r="4.2" />
      </>
    ),
    stage: (
      <>
        <path d="M4 26V14l12-8 12 8v12" />
        <path d="M11 26v-8h10v8M4 26h24" />
      </>
    ),
    brush: (
      <>
        <path d="M20.5 4.5 27 11l-11 11-6.5-6.5 11-11Z" />
        <path d="m9.5 15.5-4 6 3 3 6-4" />
      </>
    ),
    block: (
      <>
        <rect x="4" y="4" width="11" height="11" />
        <rect x="17" y="4" width="11" height="11" />
        <rect x="4" y="17" width="11" height="11" />
        <path d="m22.5 18 5.5 9h-11l5.5-9Z" />
      </>
    ),
    arrow: <path d="M4 16h23m-8-8 8 8-8 8" />,
    arrowUpRight: <path d="M8 24 24 8M10 8h14v14" />,
    plus: <path d="M16 6v20M6 16h20" />,
    close: <path d="M7 7l18 18M25 7 7 25" />,
    chevronLeft: <path d="M19 6 9 16l10 10" />,
    chevronRight: <path d="m13 6 10 10-10 10" />,
    menu: <path d="M4 11h24M4 21h24" />,
    mail: (
      <>
        <rect x="3.5" y="7" width="25" height="18" rx="1.5" />
        <path d="m4.5 8.5 11.5 9 11.5-9" />
      </>
    ),
    phone: (
      <path d="M11.5 4.5h-5A2.5 2.5 0 0 0 4 7.3C4.7 17 15 27.3 24.7 28a2.5 2.5 0 0 0 2.8-2.5v-5l-6-2-2.2 3.2a18.5 18.5 0 0 1-6-6L16.5 13l-2-6Z" />
    ),
    pin: (
      <>
        <path d="M16 28s9-8.4 9-15A9 9 0 0 0 7 13c0 6.6 9 15 9 15Z" />
        <circle cx="16" cy="12.5" r="3.4" />
      </>
    ),
    external: <path d="M14 7h11v11M25 7 11 21M22 18v6H8V10h6" />,
    check: <path d="m6 17 7 7 13-16" />,
  };

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
