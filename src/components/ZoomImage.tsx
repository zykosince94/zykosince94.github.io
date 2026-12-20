import { ReactNode, useEffect, useRef, useState } from 'react';
import Icon from './Icon';

interface Props {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
  /** What to show when it is opened, if not the picture itself. */
  opened?: ReactNode;
}

/** Shows something above the page, as large as the screen allows. Escape or any click closes it. */
function Lightbox({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  // A modal <dialog> keeps the keyboard inside it and returns to the picture that was clicked when it closes.
  useEffect(() => {
    if (!ref.current!.open) ref.current!.showModal();
  }, []);

  return (
    // The click handler is a shortcut for the mouse. The keyboard has Escape and the close button.
    <dialog ref={ref} className="lightbox" aria-label={label} onClick={() => ref.current!.close()} onClose={onClose}>
      {children}
      <button type="button" className="icon-button" aria-label="Close"><Icon name="close" /></button>
    </dialog>
  );
}

/** A picture that grows a little under the pointer and opens at full size when clicked. */
export default function ZoomImage({ src, alt, className = '', lazy = true, opened }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={`zoom ${className}`} onClick={() => setOpen(true)}>
        <img src={src} alt={alt} loading={lazy ? 'lazy' : undefined} />
        <span className="visually-hidden"> (open full size)</span>
      </button>
      {open && (
        <Lightbox label={alt} onClose={() => setOpen(false)}>
          {opened || <img src={src} alt={alt} />}
        </Lightbox>
      )}
    </>
  );
}
