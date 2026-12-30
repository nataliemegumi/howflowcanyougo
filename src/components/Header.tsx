const links = [
  { id: 'classes', label: 'Classes' },
  { id: 'playlists', label: 'Playlists' },
  { id: 'about', label: 'About' },
  { id: 'certifications', label: 'Certifications' },
];

export function Header() {
  return (
    <header className="site-header wrap">
      <p className="site-name">
        How <i>Flow</i> Can You Go
      </p>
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
