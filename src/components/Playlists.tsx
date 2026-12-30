import { site } from '../content';

export function Playlists() {
  return (
    <section id="playlists" className="tinted" aria-labelledby="playlists-heading">
      <div className="wrap">
        <h2 id="playlists-heading">Playlists</h2>
        <p className="bio">Find Natalie’s yoga playlists on Spotify at {site.spotify.handle}.</p>
        <p className="actions">
          <a className="button" href={site.spotify.url}>
            Listen on Spotify
          </a>
        </p>
      </div>
    </section>
  );
}
