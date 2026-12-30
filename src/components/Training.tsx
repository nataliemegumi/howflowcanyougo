import { training } from '../content';

export function Training() {
  return (
    <section id="certifications" className="tinted" aria-labelledby="certifications-heading">
      <div className="wrap">
        <h2 id="certifications-heading">Certifications</h2>
        <ul className="plain-list training-grid">
          {training.map(({ title, from, details }) => (
            <li key={title}>
              <h3>{title}</h3>
              {from && <p className="from">{from}</p>}
              <p>{details}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
