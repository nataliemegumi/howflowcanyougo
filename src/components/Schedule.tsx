import { classes, site, subbing } from '../content';

export function Schedule() {
  return (
    <section id="classes" className="schedule" aria-labelledby="classes-heading">
      <div className="wrap split">
        <h2 id="classes-heading">Classes</h2>
        <ul className="plain-list">
          {classes.map(({ name, when, where }) => (
            <li key={`${name} ${when}`}>
              <h3>{name}</h3>
              <p>{when}</p>
              <p>{where}</p>
            </li>
          ))}
          {subbing.map(({ where }) => (
            <li key={where}>
              <h3>{where}</h3>
              <p>Substitute teacher</p>
              <p>
                Stay tuned on <a href={site.instagram.url}>Instagram</a> for the monthly schedule.
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
