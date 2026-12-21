import { Navigate } from 'react-router-dom';
import { NavHeader } from '../components/navigation/NavHeader';
import { Footer } from '../components/navigation/Footer';
import { Eyebrow } from '../components/core/Eyebrow';
import { MusiciansList } from '../components/cards/MusiciansList';
import { site } from '../content';
import { useBreakpoint, pick } from '../hooks/useBreakpoint';

const { home } = site;

export function Musicians() {
  const bp = useBreakpoint();
  const sm = bp === 'sm';
  const padX = pick({ sm: 20, md: 36, lg: 52 }, bp);

  if (home.showRentals === false) return <Navigate to="/" replace />;

  return (
    <div className="page">
      <NavHeader />
      <div style={{ padding: `${sm ? 48 : 90}px ${padX}px ${sm ? 56 : 100}px` }}>
        <div style={{ marginBottom: 18 }}>
          <Eyebrow>{home.rentEyebrow}</Eyebrow>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: pick({ sm: 30, md: 38, lg: 44 }, bp), margin: sm ? '0 0 24px' : '0 0 32px', maxWidth: 760, letterSpacing: '-.01em' }}>
          {home.rentTitle}
        </h1>
        <MusiciansList />
      </div>
      <Footer />
    </div>
  );
}
