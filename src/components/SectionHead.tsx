import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { SplitHeading } from './SplitHeading';

type SectionHeadProps = {
  index: string;
  eyebrow: string;
  title: string;
  accent?: string;
  aside?: ReactNode;
  align?: 'start' | 'end';
};

/**
 * The repeated editorial heading pattern: an indexed eyebrow on the left,
 * a large serif statement and optional supporting copy.
 */
export function SectionHead({ index, eyebrow, title, accent, aside }: SectionHeadProps) {
  const words = title.split(' ');
  const lines =
    words.length > 2 ? [words.slice(0, 2).join(' '), words.slice(2).join(' ')] : [title];

  return (
    <div className="section-head">
      <Reveal>
        <p className="eyebrow">
          <span className="eyebrow__index">{index}</span>
          {eyebrow}
        </p>
        <SplitHeading lines={lines} className="h2 section-head__title" accentWord={accent} />
      </Reveal>
      {aside ? (
        <Reveal delay={0.12} className="section-head__aside">
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
