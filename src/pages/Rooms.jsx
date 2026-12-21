import { Navigate } from 'react-router-dom';
import { NavHeader } from '../components/navigation/NavHeader';
import { Footer } from '../components/navigation/Footer';
import { Eyebrow } from '../components/core/Eyebrow';
import { RoomCard } from '../components/cards/RoomCard';
import { site, rooms } from '../content';
import { useBreakpoint, pick } from '../hooks/useBreakpoint';

const { home } = site;

export function Rooms() {
  const bp = useBreakpoint();
  const sm = bp === 'sm';
  const padX = pick({ sm: 20, md: 36, lg: 52 }, bp);

  if (home.showRooms === false) return <Navigate to="/" replace />;

  return (
    <div className="page">
      <NavHeader />
      <div style={{ padding: `${sm ? 48 : 90}px ${padX}px ${sm ? 56 : 100}px` }}>
        <div style={{ marginBottom: 18 }}>
          <Eyebrow>{home.roomsEyebrow}</Eyebrow>
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: pick({ sm: 32, md: 40, lg: 48 }, bp), margin: sm ? '0 0 28px' : '0 0 46px', letterSpacing: '-.01em' }}>
          {home.roomsTitle}
        </h1>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${pick({ sm: 1, md: 2, lg: 3 }, bp)},1fr)`, gap: 1, background: 'var(--border)' }}>
          {rooms.map((r) => (
            <RoomCard key={r.name} {...r} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
