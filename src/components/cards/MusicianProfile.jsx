import { CornerMark } from './CrewCard';
import { Gallery } from '../gallery/Gallery';
import { useBreakpoint } from '../../hooks/useBreakpoint';

// "Label: text" items get the label in bold
function Item({ text }) {
  const m = text.match(/^([^:]{1,60}):\s+([\s\S]*)$/);
  return (
    <li style={{ fontSize: 14, color: 'var(--text-tertiary)', lineHeight: 1.6, marginBottom: 10 }}>
      {m ? (
        <>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{m[1]}:</span> {m[2]}
        </>
      ) : (
        text
      )}
    </li>
  );
}

// Full profile for a session musician with a longer description — photo on the
// left (uncropped), text and lists on the right.
export function MusicianProfile({ name, role, bio, photoSrc, sections, photos, photosHeading }) {
  const sm = useBreakpoint() === 'sm';
  const lg = useBreakpoint() === 'lg';
  const paragraphs = (bio || '').split(/\n\s*\n/).filter(Boolean);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: photoSrc && !sm ? (lg ? '340px 1fr' : '260px 1fr') : '1fr',
        gap: sm ? 24 : lg ? 56 : 36,
        padding: sm ? '36px 0' : '52px 0',
        borderTop: '1px solid var(--border)',
        alignItems: 'start',
      }}
    >
      {photoSrc && (
        <div style={{ position: 'relative', background: 'var(--surface-media)' }}>
          <img src={photoSrc} alt={name} loading="lazy" style={{ width: '100%', display: 'block', filter: 'grayscale(1)' }} />
          <CornerMark style={{ position: 'absolute', top: 8, left: 8 }} />
          <CornerMark style={{ position: 'absolute', top: 8, right: 8, transform: 'rotate(90deg)' }} />
          <CornerMark style={{ position: 'absolute', bottom: 8, right: 8, transform: 'rotate(180deg)' }} />
          <CornerMark style={{ position: 'absolute', bottom: 8, left: 8, transform: 'rotate(270deg)' }} />
        </div>
      )}
      <div style={{ maxWidth: 760 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: sm ? 22 : 26, margin: '0 0 6px', letterSpacing: '-.01em' }}>{name}</h3>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--accent)', marginBottom: 18 }}>{role}</div>
        {paragraphs.map((text, i) => (
          <p key={i} style={{ fontSize: sm ? 14 : 15, color: 'var(--text-secondary)', lineHeight: 1.65, margin: i === 0 ? 0 : '14px 0 0' }}>
            {text}
          </p>
        ))}
        {(sections || []).map((s) => (
          <div key={s.heading} style={{ marginTop: 26 }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 12 }}>{s.heading}</div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
              {(s.items || []).map((it) => (
                <Item key={it} text={it} />
              ))}
            </ul>
          </div>
        ))}
        {(photos || []).filter((p) => p.photo).length > 0 && (
          <div style={{ marginTop: 26 }}>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 12 }}>{photosHeading || 'Zdjęcia'}</div>
            <Gallery photos={photos.filter((p) => p.photo)} label={name} columns={{ sm: 2, md: 3, lg: 3 }} />
          </div>
        )}
      </div>
    </div>
  );
}
