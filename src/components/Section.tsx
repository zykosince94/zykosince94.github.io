import { ReactNode, useEffect, useRef, useState } from 'react';

interface Props {
  id: string;
  title: string;
  children: ReactNode;
}

/** A titled page section that fades in the first time it is scrolled into view. */
export default function Section({ id, title, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id={id} className={`section${shown ? ' is-shown' : ''}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}
