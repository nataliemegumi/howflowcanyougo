import { about, photos } from '../content';

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="wrap split">
        <div>
          <h2 id="about-heading">About</h2>
          <img className="portrait" {...photos.portrait} loading="lazy" />
        </div>
        <p className="bio">{about}</p>
      </div>
      <div className="wrap gallery">
        {photos.gallery.map((photo) => (
          <img key={photo.src} {...photo} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
