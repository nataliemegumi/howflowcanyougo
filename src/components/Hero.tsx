import { photos, site } from '../content';

export function Hero() {
  return (
    <div className="hero wrap">
      <div>
        <h1>Yoga with {site.teacher}</h1>
        <p className="tagline">{site.tagline}</p>
        <p className="actions">
          <a className="button" href={site.instagram.url}>
            Follow on Instagram
          </a>
          <a href="#classes">See class schedule</a>
        </p>
      </div>
      <div className="arch">
        <img {...photos.hero} fetchPriority="high" />
      </div>
    </div>
  );
}
