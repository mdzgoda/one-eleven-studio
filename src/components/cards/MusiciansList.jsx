import { Button } from '../core/Button';
import { CrewCard } from './CrewCard';
import { MusicianProfile } from './MusicianProfile';
import { site, musicians } from '../../content';
import { useBreakpoint, pick } from '../../hooks/useBreakpoint';

const { home, bookingPage } = site;

// Intro text, the musicians collection and the booking CTA — shared by the
// home section and the Muzycy Sesyjni page.
export function MusiciansList() {
  const bp = useBreakpoint();
  const sm = bp === 'sm';
  // musicians with section lists get a full profile, the rest a compact card
  const profiles = musicians.filter((m) => m.sections && m.sections.length);
  const others = musicians.filter((m) => !(m.sections && m.sections.length));
  return (
    <>
      {home.rentBody && (
        <div style={{ maxWidth: 760, marginBottom: musicians.length ? (sm ? 28 : 44) : 0 }}>
          {home.rentBody.split(/\n\s*\n/).filter(Boolean).map((text, i) => (
            <p key={i} style={{ fontSize: sm ? 15 : 16, lineHeight: 1.6, color: 'var(--text-secondary)', margin: i === 0 ? 0 : '16px 0 0' }}>
              {text}
            </p>
          ))}
        </div>
      )}
      {profiles.length > 0 && (
        <div style={{ borderBottom: others.length ? 'none' : '1px solid var(--border)' }}>
          {profiles.map((m) => (
            <MusicianProfile key={m.name} {...m} />
          ))}
        </div>
      )}
      {others.length > 0 && (
        <div style={{ borderTop: profiles.length ? '1px solid var(--border)' : 'none', paddingTop: profiles.length ? (sm ? 36 : 52) : 0, display: 'grid', gridTemplateColumns: `repeat(${Math.min(others.length, pick({ sm: 1, md: 2, lg: 3 }, bp))},1fr)`, gap: sm ? 32 : `40px ${pick({ md: 44, lg: 72 }, bp)}px` }}>
          {others.map((m) => (
            <CrewCard key={m.name} {...m} />
          ))}
        </div>
      )}
      {bookingPage.visible !== false && home.rentButtonLabel && (
        <div style={{ marginTop: sm ? 36 : 56 }}>
          <Button variant="primary" href="/book?sesja=Muzyk%20sesyjny">{home.rentButtonLabel}</Button>
        </div>
      )}
    </>
  );
}
