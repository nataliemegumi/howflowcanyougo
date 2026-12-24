const links = [
  { id: 'classes', label: 'Classes' },
  { id: 'about', label: 'About' },
  { id: 'training', label: 'Training' },
  { id: 'playlists', label: 'Playlists' },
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
