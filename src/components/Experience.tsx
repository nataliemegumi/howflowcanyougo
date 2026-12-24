import { experience } from '../content';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading">
      <div className="wrap split">
        <h2 id="experience-heading">Experience</h2>
        <ul className="plain-list rows">
          {experience.map(({ place, dates }) => (
            <li key={place}>
              <h3>{place}</h3>
              <p>{dates}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
