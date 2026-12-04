import { Link } from 'react-router-dom';

/** The school's mark: a bracketed M in gold with the wordmark set in small caps. */
export function Brand({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <Link to="/" className={`brand brand--${tone}`} aria-label="Mayoor School, Ajmer — home">
      <span className="brand__mark" aria-hidden="true">
        M
      </span>
      <span className="brand__type">
        <span className="brand__name">Mayoor School</span>
        <span className="brand__place">Ajmer · Est. 1980</span>
      </span>
    </Link>
  );
}
