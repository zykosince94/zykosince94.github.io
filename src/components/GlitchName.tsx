import { useEffect, useRef } from 'react';

// Each layer is a coloured copy of the name, cut down to one horizontal band. styles.css colours them red and
// cyan in turn, echoing the split colours of the background picture.
const LAYERS = [0, 1, 2, 3];

interface Band {
  /** When this band gives way to the next one, in the same milliseconds as requestAnimationFrame. */
  endsAt: number;
  top: number;
  height: number;
  x: number;
  /** Movement per millisecond: sideways in pixels, downwards in percent of the name's height. */
  speedX: number;
  speedY: number;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);

function nextBand(now: number): Band {
  const side = Math.random() < 0.5 ? -1 : 1;
  // Some turns are short and show nothing. With four layers there is always something moving, but the name
  // underneath stays easy to read.
  const resting = Math.random() < 0.3;
  return {
    endsAt: now + (resting ? between(60, 160) : between(90, 240)),
    top: between(0, 80),
    height: resting ? 0 : between(6, 26),
    x: side * between(3, 10),
    speedX: between(-0.04, 0.04),
    speedY: between(-0.08, 0.08),
  };
}

interface Props {
  name: string;
  /** Off while the name is out of view, so it doesn't use the processor for nothing. */
  active: boolean;
}

/**
 * The name, with a short burst of glitch every two to three seconds. During a burst, bands jump to new random
 * places and glide in between. Their position is worked out again for every frame the screen can show, so the
 * movement is as smooth as the screen allows (60, 120 or 144 frames a second) and no two bursts are the same.
 */
export default function GlitchName({ name, active }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const layers = Array.from(ref.current!.querySelectorAll<HTMLElement>('.glitch-layer'));
    let timer = 0;
    let frame = 0;

    // Without their inline styles, the layers are hidden (see styles.css).
    const hide = () => layers.forEach((layer) => layer.removeAttribute('style'));

    const burst = () => {
      const start = performance.now();
      const endsAt = start + between(600, 900);
      const bands = layers.map(() => nextBand(start));
      let previous = start;

      const draw = (now: number) => {
        if (now >= endsAt) {
          hide();
          timer = window.setTimeout(burst, between(2000, 3000));
          return;
        }
        // Time-based, not frame-based: the glitch runs at the same speed on every screen.
        const elapsed = Math.min(Math.max(now - previous, 0), 50);
        previous = now;

        layers.forEach((layer, index) => {
          if (now >= bands[index].endsAt) bands[index] = nextBand(now);
          const band = bands[index];
          band.x += band.speedX * elapsed;
          band.top += band.speedY * elapsed;
          const bottom = 100 - band.top - band.height;
          layer.style.transform = `translate3d(${band.x.toFixed(2)}px, 0, 0)`;
          layer.style.clipPath = `inset(${band.top.toFixed(2)}% -20px ${bottom.toFixed(2)}% -20px)`;
        });
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };
    timer = window.setTimeout(burst, 600);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      hide();
    };
  }, [active]);

  return (
    <h1 ref={ref}>
      {name}
      {/* The copies are drawn by CSS from data-text, so the name is in the page only once. */}
      {LAYERS.map((layer) => (
        <span key={layer} className="glitch-layer" data-text={name} aria-hidden="true" />
      ))}
    </h1>
  );
}
