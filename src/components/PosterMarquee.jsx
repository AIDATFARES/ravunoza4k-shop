import Image from 'next/image';
import Link from 'next/link';

const posters = Array.from({ length: 25 }, (_, i) => `/images/posters/rvz-${String(i + 1).padStart(2, '0')}.webp`);
const rowA = posters.slice(0, 13);
const rowB = posters.slice(13);

function Row({ items, reverse }) {
  return (
    <div className={`marquee__row${reverse ? ' marquee__row--reverse' : ''}`}>
      <ul className="marquee__track">
        {[...items, ...items].map((src, i) => (
          <li key={`${src}-${i}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image src={src} alt={i >= items.length ? '' : 'Poster of a film or series from the Ravunoza4K VOD library'} width={130} height={195} loading="lazy" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two rows of small posters drifting sideways in opposite directions. Pauses on hover; still under reduced motion. */
export default function PosterMarquee() {
  return (
    <div className="marquee" role="region" aria-label="Films and series in the on-demand library">
      <div className="marquee__head">
        <p className="marquee__title"><span className="marquee__badge">VOD</span> 200,000+ films and series on demand</p>
        <Link href="/channels/" className="marquee__link">See how the library is sorted</Link>
      </div>
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
