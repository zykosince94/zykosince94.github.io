import { useEffect, useRef, useState } from 'react';
import portrait from '../assets/images/portrait.jpg';
import { profile, resumeUrl } from '../content';
import ExternalLink from './ExternalLink';
import GlitchName from './GlitchName';
import Icon from './Icon';
import SocialLinks from './SocialLinks';
import ZoomImage from './ZoomImage';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  // The background picture belongs to the intro. Once the intro has mostly scrolled away, the picture fades so
  // that it doesn't compete with the text in front of it.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio > 0.45), {
      threshold: 0.45,
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* The picture is set here because it lives in public/, where the game pages use it too. */}
      <div
        className={`backdrop${inView ? '' : ' is-faint'}`}
        style={{ backgroundImage: 'url(bg.png)' }}
        aria-hidden="true"
      />
      <section ref={ref} id="top" className="hero" aria-label="Introduction">
        <ZoomImage className="portrait" src={portrait} alt={`Photo of ${profile.name}`} lazy={false} />
        <GlitchName name={profile.name} active={inView} />
        <p className="roles">{profile.roles}</p>
        <p className="intro">{profile.intro}</p>
        <div className="hero-links">
          <ExternalLink className="button" href={resumeUrl}><Icon name="document" />Resume</ExternalLink>
          <SocialLinks />
        </div>
      </section>
    </>
  );
}
