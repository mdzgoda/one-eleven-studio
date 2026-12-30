import { Navigate } from 'react-router-dom';
import { NavHeader } from '../components/navigation/NavHeader';
import { Footer } from '../components/navigation/Footer';
import { Eyebrow } from '../components/core/Eyebrow';
import { Button } from '../components/core/Button';
import { site } from '../content';
import { useBreakpoint, pick } from '../hooks/useBreakpoint';

const { classicalPage: page, bookingPage } = site;

const paragraphs = (text) => (text || '').split(/\n\s*\n/).filter(Boolean);

function Block({ heading, intro, items, bp }) {
  if (!heading && !(items && items.length)) return null;
  const sm = bp === 'sm';
  return (
    <div style={{ marginTop: sm ? 48 : 80 }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: pick({ sm: 22, md: 26, lg: 30 }, bp), margin: intro ? '0 0 14px' : sm ? '0 0 24px' : '0 0 34px', letterSpacing: '-.01em', maxWidth: 760 }}>
        {heading}
      </h2>
      {intro && (
        <p style={{ fontSize: sm ? 15 : 16, lineHeight: 1.6, color: 'var(--text-secondary)', maxWidth: 760, margin: sm ? '0 0 24px' : '0 0 34px' }}>{intro}</p>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min((items || []).length || 1, pick({ sm: 1, md: 1, lg: 3 }, bp))},1fr)`, gap: 1, background: 'var(--border)' }}>
        {(items || []).map((it) => (
          <div key={it.title} style={{ background: 'var(--surface)', padding: sm ? 22 : 30 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, lineHeight: 1.3, margin: '0 0 12px' }}>{it.title}</h3>
            <p style={{ fontSize: 14, color: 'var(--text-tertiary)', lineHeight: 1.6, margin: 0 }}>{it.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Classical() {
  const bp = useBreakpoint();
  const sm = bp === 'sm';
  const padX = pick({ sm: 20, md: 36, lg: 52 }, bp);

  if (page.visible === false) return <Navigate to="/" replace />;

  const photos = (page.photos || []).filter(Boolean);

  return (
    <div className="page">
      <NavHeader />
      <div style={{ padding: `${sm ? 48 : 90}px ${padX}px ${sm ? 56 : 100}px` }}>
        <div style={{ marginBottom: 18 }}>
          <Eyebrow>{page.eyebrow}</Eyebrow>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: pick({ sm: 30, md: 38, lg: 46 }, bp), lineHeight: 1.12, margin: '0 0 28px', maxWidth: 900, letterSpacing: '-.01em' }}>
          {page.title}
        </h1>
        <div style={{ maxWidth: 760 }}>
          {paragraphs(page.intro).map((text, i) => (
            <p key={i} style={{ fontSize: sm ? 15 : 17, lineHeight: 1.6, color: 'var(--text-secondary)', margin: i === 0 ? 0 : '16px 0 0' }}>
              {text}
            </p>
          ))}
        </div>

        {photos.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: photos.length === 1 || sm ? '1fr' : 'repeat(2,1fr)', gap: 14, marginTop: sm ? 36 : 56 }}>
            {photos.map((src, i) => (
              <div key={src} style={{ aspectRatio: photos.length === 1 || (i === 0 && photos.length === 3 && !sm) ? '16/8' : '16/10', gridColumn: i === 0 && photos.length === 3 && !sm ? '1 / -1' : 'auto', background: 'var(--surface-media)', overflow: 'hidden' }}>
                <img src={src} alt={page.photosCaption || page.spaceHeading} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            ))}
          </div>
        )}
        {photos.length > 0 && page.photosCaption && (
          <p style={{ fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.5, margin: '10px 0 0' }}>{page.photosCaption}</p>
        )}

        <Block heading={page.spaceHeading} intro={page.spaceIntro} items={page.spaceItems} bp={bp} />
        <Block heading={page.audienceHeading} items={page.audienceItems} bp={bp} />
        <Block heading={page.whyHeading} items={page.whyItems} bp={bp} />

        {bookingPage.visible !== false && page.ctaLabel && (
          <div style={{ marginTop: sm ? 48 : 80 }}>
            <Button variant="primary" href="/book?sesja=Muzyka%20Klasyczna">{page.ctaLabel}</Button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
