import { MouseEvent, useEffect, useRef } from 'react';
import { jobs } from '../content';
import ExternalLink from './ExternalLink';
import Icon from './Icon';
import Section from './Section';
import Tools from './Tools';

/** Opens a job by unfolding it. Opening <details> is instant in most browsers, so the movement is added here. */
function expand(job: HTMLDetailsElement) {
  job.open = true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const details = job.querySelector<HTMLElement>('.job-details')!;
  details.animate(
    [
      { height: 0, paddingBottom: 0, opacity: 0, overflow: 'hidden' },
      { height: `${details.offsetHeight}px`, opacity: 1, overflow: 'hidden' },
    ],
    { duration: 450, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
  );
}

/** Opens each job, once, as the visitor scrolls down to it. A job they close again stays closed. */
function useExpandOnScroll() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const waiting = new Set(Array.from(ref.current!.querySelectorAll('details')));
    let settled = 0;

    // The margin makes a job count as reached when it is about a third of the way up the screen.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, boundingClientRect, target }) => {
        // A job that comes in at the top means scrolling up. Opening it would push away what is being read.
        if (!isIntersecting || boundingClientRect.top < window.innerHeight * 0.2) return;
        const job = target.parentElement as HTMLDetailsElement;
        waiting.delete(job);
        observer.unobserve(target);
        if (!job.open) expand(job);
      });
    }, { rootMargin: '0px 0px -35% 0px' });
    const watch = () => waiting.forEach((job) => observer.observe(job.querySelector('summary')!));

    // A menu link scrolls past the jobs to a place worked out beforehand. Opening jobs on the way would move that
    // place, so watching stops at the click and resumes once the page has stood still for a moment.
    const resumeWhenSettled = () => {
      window.clearTimeout(settled);
      settled = window.setTimeout(() => {
        window.removeEventListener('scroll', resumeWhenSettled);
        watch();
      }, 200);
    };
    const pauseForJump = (event: Event) => {
      if (!(event.target as Element).closest('a[href^="#"]')) return;
      observer.disconnect();
      window.addEventListener('scroll', resumeWhenSettled, { passive: true });
      resumeWhenSettled();
    };

    watch();
    document.addEventListener('click', pauseForJump);
    return () => {
      observer.disconnect();
      window.clearTimeout(settled);
      window.removeEventListener('scroll', resumeWhenSettled);
      document.removeEventListener('click', pauseForJump);
    };
  }, []);

  return ref;
}

export default function Career() {
  const ref = useExpandOnScroll();

  const openSmoothly = (event: MouseEvent<HTMLElement>) => {
    const job = event.currentTarget.parentElement as HTMLDetailsElement;
    if (job.open) return; // Closing is left to the browser.
    event.preventDefault();
    expand(job);
  };

  return (
    <Section id="career" title="Career">
      <div ref={ref}>
        {jobs.map((job, index) => (
          // <details> gives keyboard support and find-in-page for free.
          <details key={job.role} className="job" open={index === 0}>
            <summary onClick={openSmoothly}>
              <img className="job-logo" src={job.logo} alt="" width={64} height={64} loading="lazy" />
              <span className="job-heading">
                <h3>{job.role}</h3>
                <span className="job-company">{job.company} · {job.place}</span>
                <span className="job-summary">{job.summary}</span>
              </span>
              <span className="job-dates">{job.from} – {job.to}</span>
              <Icon name="plus" />
            </summary>
            <div className="job-details">
              <ul className="highlights">
                {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <Tools title="Tech used" items={job.tools} />
              <ExternalLink href={job.website} className="text-link">Visit website</ExternalLink>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
