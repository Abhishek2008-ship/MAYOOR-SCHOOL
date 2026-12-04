type MarqueeProps = {
  items: string[];
  /** Seconds for one full pass. Slower is more expensive-looking. */
  duration?: number;
  className?: string;
  separator?: string;
};

/** Infinite horizontal band of short labels. Duplicated once, CSS-animated. */
export function Marquee({ items, duration = 42, className, separator = '✦' }: MarqueeProps) {
  const track = [...items, ...items];

  return (
    <div className={`marquee ${className ?? ''}`}>
      <div className="marquee__track" style={{ animationDuration: `${duration}s` }}>
        {track.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`} aria-hidden={index >= items.length}>
            {item}
            <span className="marquee__sep" aria-hidden="true">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
