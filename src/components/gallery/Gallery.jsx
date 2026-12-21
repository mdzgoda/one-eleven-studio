import { useCallback, useEffect, useState } from 'react';
import { useBreakpoint, pick } from '../../hooks/useBreakpoint';

function NavButton({ onClick, label, style, children }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={label}
      style={{
        position: 'absolute',
        width: 44,
        height: 44,
        borderRadius: '50%',
        border: '1px solid var(--border-strong)',
        background: 'rgba(11,11,12,.6)',
        color: 'var(--text-primary)',
        fontSize: 20,
        lineHeight: 1,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function Lightbox({ photos, index, onClose, onChange }) {
  const count = photos.length;
  const step = useCallback((d) => onChange((index + d + count) % count), [index, count, onChange]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, step]);

  const { photo, caption } = photos[index];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galeria zdjęć"
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(11,11,12,.94)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 14, padding: '56px 16px 40px' }}
    >
      <img
        src={photo}
        alt={caption || `Zdjęcie ${index + 1} z ${count}`}
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '100%', maxHeight: 'calc(100vh - 130px)', objectFit: 'contain', display: 'block' }}
      />
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-tertiary)', textAlign: 'center' }}>
        {caption ? `${caption} · ` : ''}
        {index + 1} / {count}
      </div>
      <NavButton onClick={onClose} label="Zamknij" style={{ top: 14, right: 14 }}>✕</NavButton>
      {count > 1 && (
        <>
          <NavButton onClick={() => step(-1)} label="Poprzednie zdjęcie" style={{ left: 14, top: '50%', transform: 'translateY(-50%)' }}>‹</NavButton>
          <NavButton onClick={() => step(1)} label="Następne zdjęcie" style={{ right: 14, top: '50%', transform: 'translateY(-50%)' }}>›</NavButton>
        </>
      )}
    </div>
  );
}

// Photos keep their own proportions (portrait and landscape mix freely), and
// clicking one opens it full-size.
export function Gallery({ photos, label, columns = { sm: 2, md: 3, lg: 4 } }) {
  const bp = useBreakpoint();
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <div style={{ columnCount: pick(columns, bp), columnGap: 14 }}>
        {photos.map((p, i) => (
          <button
            key={p.photo}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Powiększ zdjęcie ${i + 1}: ${label}`}
            style={{ all: 'unset', display: 'block', width: '100%', marginBottom: 14, breakInside: 'avoid', cursor: 'zoom-in', background: 'var(--surface-media)' }}
          >
            <img src={p.photo} alt={p.caption || `${label} — zdjęcie ${i + 1}`} loading="lazy" style={{ width: '100%', display: 'block' }} />
          </button>
        ))}
      </div>
      {open !== null && <Lightbox photos={photos} index={open} onClose={close} onChange={setOpen} />}
    </>
  );
}
