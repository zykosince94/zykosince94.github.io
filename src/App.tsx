import { useEffect } from 'react';
import Career from './components/Career';
import Contact from './components/Contact';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { profile } from './content';
import useTheme from './useTheme';

export default function App() {
  const [theme, toggleTheme] = useTheme();

  // The browser looks for the section named in the address (as in "/#projects", linked from the game pages) before
  // React has drawn it, so it has to be found again here. An animated scroll would open the jobs on its way and
  // stop short, hence "instant" (which this TypeScript version doesn't know yet).
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Skills />
        <Career />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}
