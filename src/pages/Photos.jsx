import { Navigate } from 'react-router-dom';
import { NavHeader } from '../components/navigation/NavHeader';
import { Footer } from '../components/navigation/Footer';
import { Eyebrow } from '../components/core/Eyebrow';
import { Gallery } from '../components/gallery/Gallery';
import { site, galleries } from '../content';
import { useBreakpoint, pick } from '../hooks/useBreakpoint';

const { galleryPage } = site;

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Photo albums only — recordings live on the Realizacje page. Albums with no photos stay hidden.
const albums = galleries
  .map((g) => ({ id: slug(g.name), title: g.name, intro: g.intro, photos: (g.photos || []).filter((p) => p.photo) }))
  .filter((a) => a.photos.length);

export function Photos() {
  const bp = useBreakpoint();
  const sm = bp === 'sm';
  const padX = pick({ sm: 20, md: 36, lg: 52 }, bp);

  if (galleryPage.visible === false) return <Navigate to="/" replace />;

  return (
    <div className="page">
      <NavHeader />
      <div style={{ padding: `${sm ? 48 : 90}px ${padX}px ${sm ? 56 : 100}px` }}>
        <div style={{ marginBottom: 18 }}>
          <Eyebrow>{galleryPage.eyebrow}</Eyebrow>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: pick({ sm: 32, md: 40, lg: 48 }, bp), margin: sm ? '0 0 28px' : '0 0 40px', letterSpacing: '-.01em' }}>
          {galleryPage.title}
        </h1>

        {albums.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: sm ? 36 : 56 }}>
            {albums.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                style={{ fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '.03em', color: 'var(--text-secondary)', border: '1px solid var(--border-strong)', padding: '8px 16px' }}
              >
                {a.title}
              </a>
            ))}
          </div>
        )}

        {albums.map((a) => (
          <section key={a.id} id={a.id} style={{ scrollMarginTop: 40, marginBottom: sm ? 56 : 90 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: pick({ sm: 24, md: 28, lg: 32 }, bp), margin: '0 0 20px', letterSpacing: '-.01em' }}>{a.title}</h2>
            {a.intro && <p style={{ fontSize: sm ? 15 : 16, lineHeight: 1.6, color: 'var(--text-secondary)', maxWidth: 760, margin: '0 0 24px' }}>{a.intro}</p>}
            <Gallery photos={a.photos} label={a.title} />
          </section>
        ))}
      </div>
      <Footer />
    </div>
  );
}
