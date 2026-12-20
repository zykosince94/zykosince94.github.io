import type { Strip } from '../content';

// The grid's own units. It is scaled to the screen as a whole, like a picture.
const WIDTH = 1480;
const GAP = 12;
const PER_ROW = 2;

/**
 * The pictures of a wide strip, stacked in rows of two. They are cut out of the one file while drawing, so there is
 * nothing extra to download. Each row is as tall as it must be to fill the width, so pictures of different widths
 * still end in a straight edge without being cropped.
 */
export default function PictureGrid({ strip }: { strip: Strip }) {
  let top = 0;
  const pictures = strip.parts.map((part, index) => {
    const start = index - (index % PER_ROW);
    const row = strip.parts.slice(start, start + PER_ROW);
    const shape = ({ width, height }: typeof part) => width / height;
    const height = (WIDTH - GAP * (row.length - 1)) / row.reduce((sum, each) => sum + shape(each), 0);
    const left = row.slice(0, index - start).reduce((sum, each) => sum + shape(each) * height + GAP, 0);
    const y = top;
    if (index === start + row.length - 1) top += height + GAP;
    return { part, left, y, width: shape(part) * height, height };
  });
  const total = top - GAP;

  return (
    <svg
      className="picture-grid"
      viewBox={`0 0 ${WIDTH} ${total}`}
      style={{ aspectRatio: `${WIDTH} / ${total}`, width: `min(${WIDTH}px, 100vw - 48px, (100vh - 48px) * ${WIDTH / total})` }}
      role="img"
      aria-label={strip.alt}
    >
      {pictures.map(({ part, left, y, width, height }) => (
        <svg
          key={part.x}
          x={left}
          y={y}
          width={width}
          height={height}
          viewBox={`${part.x} ${part.y} ${part.width} ${part.height}`}
        >
          <image href={strip.image} width={strip.width} height={strip.height} />
        </svg>
      ))}
    </svg>
  );
}
