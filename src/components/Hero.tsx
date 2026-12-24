import { photos, site } from '../content';

export function Hero() {
  return (
    <div className="hero wrap">
      <div>
        <h1>
          <i>Flow</i> with {site.teacher}
        </h1>
        <p className="tagline">{site.tagline}</p>
        <p className="actions">
          <a className="button" href={site.instagram.url}>
            Follow on Instagram
          </a>
          <a className="button button-outline" href={site.youtube.url}>
            Follow on YouTube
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
