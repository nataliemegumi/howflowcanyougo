import { classes } from '../content';

export function Schedule() {
  return (
    <section id="classes" className="schedule" aria-labelledby="classes-heading">
      <div className="wrap split">
        <h2 id="classes-heading">Classes</h2>
        <ul className="plain-list">
          {classes.map(({ when, where }) => (
            <li key={`${when} ${where}`}>
              <h3>{when}</h3>
              <p>{where}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
