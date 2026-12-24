import { site } from '../content';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© 2026 {site.teacher}</p>
        <p>
          Instagram: <a href={site.instagram.url}>{site.instagram.handle}</a>
        </p>
        <p>
          YouTube: <a href={site.youtube.url}>{site.youtube.handle}</a>
        </p>
      </div>
    </footer>
  );
}
