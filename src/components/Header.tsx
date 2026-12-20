import { useEffect, useRef, useState } from 'react';
import { profile, resumeUrl } from '../content';
import type { Theme } from '../useTheme';
import ExternalLink from './ExternalLink';
import Icon from './Icon';

const sections = [
  { id: 'skills', label: 'Skills' },
  { id: 'career', label: 'Career' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

/** The id of the section crossing the middle of the screen, if there is one. */
function useCurrentSection() {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    // The margins shrink the observed area to a thin line at mid-screen, so at most one section is on it.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        setCurrent((previous) => {
          if (isIntersecting) return target.id;
          return previous === target.id ? undefined : previous;
        });
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    sections.forEach(({ id }) => observer.observe(document.getElementById(id)!));
    return () => observer.disconnect();
  }, []);

  return current;
}

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Header({ theme, onToggleTheme }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const current = useCurrentSection();
  const menuRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);

  // Slides the red marker behind the current section's link. It keeps its last place while it fades out.
  useEffect(() => {
    const place = () => {
      const link = menuRef.current!.querySelector<HTMLElement>('[aria-current]');
      if (!link) return;
      markerRef.current!.style.left = `${link.offsetLeft}px`;
      markerRef.current!.style.width = `${link.offsetWidth}px`;
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [current]);

  // At the top of the page the header is see-through, so the background picture isn't cut off behind it.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className={`header${scrolled || menuOpen ? ' is-solid' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="logo" aria-label={`${profile.name}, back to top`}>
          {/* "RP" grows into the full name once the large one in the intro has scrolled away. */}
          {profile.name.split(' ').map((word) => (
            <span key={word} className={`logo-word${current ? ' is-full' : ''}`}>
              {word[0]}
              <span className="logo-rest"><span>{word.slice(1)}</span></span>
            </span>
          ))}
        </a>

        <nav ref={menuRef} id="menu" className={`menu${menuOpen ? ' is-open' : ''}`} aria-label="Main">
          <span ref={markerRef} className={`menu-marker${current ? ' is-shown' : ''}`} aria-hidden="true" />
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? 'true' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <ExternalLink href={resumeUrl} className="menu-resume">Resume</ExternalLink>
        </nav>

        <button
          type="button"
          className="icon-button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
        <button
          type="button"
          className="icon-button menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu"
          aria-label="Menu"
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
