import { Navigate } from 'react-router-dom';
import { NavHeader } from '../components/navigation/NavHeader';
import { Footer } from '../components/navigation/Footer';
import { Eyebrow } from '../components/core/Eyebrow';
import { TrackRow } from '../components/cards/TrackRow';
import { InlinePlayer } from '../components/player/InlinePlayer';
import { Gallery } from '../components/gallery/Gallery';
import { site, portfolio, workCategories } from '../content';
import { useBreakpoint, pick } from '../hooks/useBreakpoint';

const { home, workPage } = site;

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Categories come from the CMS and carry both the recordings and the photos of
// a session: recordings first (people listen before they look), photos below.
// Recordings with no (or an unknown) category are collected under a final
// "other" heading. Categories with neither recordings nor photos stay hidden.
function buildSections() {
  const known = new Set(workCategories.map((c) => c.name));
  const sections = workCategories.map((c) => ({
    id: slug(c.name),
    title: c.name,
    intro: c.intro,
    tracks: portfolio.filter((p) => p.category === c.name),
    photos: (c.photos || []).filter((p) => p.photo),
  }));
  const others = portfolio.filter((p) => !known.has(p.category));
  if (others.length) sections.push({ id: 'pozostale', title: workPage.otherHeading, tracks: others, photos: [] });
  return sections.filter((s) => s.tracks.length || s.photos.length);
}

const sections = buildSections();
const audioTracks = portfolio.filter((p) => p.audioSrc);

export function Work() {
  const bp = useBreakpoint();
  const sm = bp === 'sm';
  const padX = pick({ sm: 20, md: 36, lg: 52 }, bp);

  if (home.showWork === false) return <Navigate to="/" replace />;

  return (
    <div className="page">
      <NavHeader />
      <div style={{ padding: `${sm ? 48 : 90}px ${padX}px ${sm ? 56 : 100}px` }}>
        <div style={{ marginBottom: 18 }}>
          <Eyebrow>{workPage.eyebrow}</Eyebrow>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: pick({ sm: 32, md: 40, lg: 48 }, bp), margin: sm ? '0 0 28px' : '0 0 40px', letterSpacing: '-.01em' }}>
          {workPage.title}
        </h1>

        {/* the player stays in view while scrolling through the recordings */}
        {audioTracks.length > 0 && (
          <div style={{ position: 'sticky', top: 0, zIndex: 20, background: 'var(--surface)', padding: '10px 0', marginBottom: sm ? 24 : 36 }}>
            <InlinePlayer tracks={audioTracks} />
          </div>
        )}

        {sections.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: sm ? 36 : 56 }}>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                style={{ fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '.03em', color: 'var(--text-secondary)', border: '1px solid var(--border-strong)', padding: '8px 16px' }}
              >
                {s.title}
              </a>
            ))}
          </div>
        )}

        {sections.map((s) => (
          <section key={s.id} id={s.id} style={{ scrollMarginTop: 110, marginBottom: sm ? 40 : 64 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: pick({ sm: 24, md: 28, lg: 32 }, bp), margin: '0 0 20px', letterSpacing: '-.01em' }}>{s.title}</h2>
            {s.intro && (
              <p style={{ fontSize: sm ? 15 : 16, lineHeight: 1.6, color: 'var(--text-secondary)', maxWidth: 760, margin: '0 0 24px' }}>{s.intro}</p>
            )}
            {s.tracks.length > 0 && (
              <div style={{ maxWidth: 760, borderTop: '1px solid var(--border-soft)' }}>
                {s.tracks.map((t) => (
                  <TrackRow key={t.caption} {...t} />
                ))}
              </div>
            )}
            {s.photos.length > 0 && (
              <div style={{ marginTop: s.tracks.length ? (sm ? 28 : 40) : 0 }}>
                <Gallery photos={s.photos} label={s.title} />
              </div>
            )}
          </section>
        ))}
      </div>
      <Footer />
    </div>
  );
}
