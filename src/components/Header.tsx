import { site } from '../content';

const links = [
  { id: 'classes', label: 'Classes' },
  { id: 'about', label: 'About' },
  { id: 'training', label: 'Training' },
  { id: 'experience', label: 'Experience' },
];

export function Header() {
  return (
    <header className="site-header wrap">
      <p className="site-name">{site.name}</p>
      <nav aria-label="Main">
        <ul>
          {links.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
