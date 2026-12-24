import { training } from '../content';

export function Training() {
  return (
    <section id="training" className="tinted" aria-labelledby="training-heading">
      <div className="wrap">
        <h2 id="training-heading">Training and certifications</h2>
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
