import { about, photos } from '../content';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="wrap split">
        <div>
          <h2 id="about-heading">About</h2>
          {photos.portrait && <img className="portrait" {...photos.portrait} loading="lazy" />}
        </div>
        <p className="bio">{about}</p>
      </div>
    </section>
  );
}
