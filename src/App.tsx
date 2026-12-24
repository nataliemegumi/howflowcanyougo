import { About } from './components/About';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Playlists } from './components/Playlists';
import { Schedule } from './components/Schedule';
import { Training } from './components/Training';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Schedule />
        <About />
        <Training />
        <Playlists />
      </main>
      <Footer />
    </>
  );
}
