import { useState } from 'react';

export function CornerMark({ style }) {
  return (
    <svg width="14" height="10" viewBox="0 0 18 12" style={style} fill="none">
      <path d="M1 1H17M1 1V11" stroke="var(--text-quiet)" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function CrewCard({ name, role, bio, photoSrc, awards, sections }) {
  const paragraphs = (bio || '').split(/\n\s*\n/).filter(Boolean);
  const [hover, setHover] = useState(false);
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ opacity: hover ? 0.85 : 1, transition: 'opacity .2s ease' }}>
      {photoSrc && (
        <div style={{ position: 'relative', width: '100%', aspectRatio: '1', background: 'var(--surface-media)', marginBottom: 18, overflow: 'hidden' }}>
          <img src={photoSrc} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1)' }} />
          <CornerMark style={{ position: 'absolute', top: 8, left: 8 }} />
          <CornerMark style={{ position: 'absolute', top: 8, right: 8, transform: 'rotate(90deg)' }} />
          <CornerMark style={{ position: 'absolute', bottom: 8, right: 8, transform: 'rotate(180deg)' }} />
          <CornerMark style={{ position: 'absolute', bottom: 8, left: 8, transform: 'rotate(270deg)' }} />
        </div>
      )}
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, marginBottom: 4 }}>{name}</div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--accent)', marginBottom: 10 }}>{role}</div>
      {paragraphs.map((text, i) => (
        <p key={i} style={{ fontSize: 13, color: 'var(--text-tertiary)', lineHeight: 1.5, margin: i === 0 ? 0 : '12px 0 0' }}>
          {text}
        </p>
      ))}
      {awards && awards.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 8 }}>
            Wybrane nagrody i wyróżnienia
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {awards.map((a) => (
              <li key={a} style={{ fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.5, marginBottom: 6 }}>
                {a}
              </li>
            ))}
          </ul>
        </div>
      )}
      {(sections || []).map((sec) => (
        <div key={sec.heading} style={{ marginTop: 16 }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 8 }}>
            {sec.heading}
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {(sec.items || []).map((it) => {
              // "Label: text" items get the label emphasised
              const m = it.match(/^([^:]{1,60}):\s+([\s\S]*)$/);
              return (
                <li key={it} style={{ fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.5, marginBottom: 8 }}>
                  {m ? (
                    <>
                      <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{m[1]}:</span> {m[2]}
                    </>
                  ) : (
                    it
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
