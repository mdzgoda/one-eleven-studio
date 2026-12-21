import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site } from '../../content';
import { useIsMobile } from '../../hooks/useBreakpoint';

const { branding, home, gearPage, crewPage, classicalPage, galleryPage, bookingPage } = site;

function NavLink({ href, children, accent, current, onClick, big }) {
  const [hover, setHover] = useState(false);
  const highlighted = hover || current;
  return (
    <Link
      to={href}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-current={current ? 'page' : undefined}
      style={{
        color: accent ? (hover ? 'var(--surface)' : 'var(--accent)') : highlighted ? 'var(--accent)' : 'var(--text-primary)',
        // the booking link is a bordered button so it stands out as the call to action
        ...(accent && {
          border: '1px solid var(--accent)',
          background: hover ? 'var(--accent)' : 'transparent',
          padding: big ? '12px 20px' : '9px 18px',
          fontWeight: 600,
          textAlign: 'center',
        }),
        whiteSpace: 'nowrap',
        fontFamily: 'var(--font-body)',
        fontSize: big ? 17 : 13,
        letterSpacing: '.03em',
        transition: 'color .15s ease, background .15s ease',
      }}
    >
      {children}
    </Link>
  );
}

function MenuIcon({ open }) {
  const bar = {
    width: 20,
    height: 1,
    background: 'var(--text-primary)',
    transition: 'transform .2s ease, opacity .2s ease',
  };
  return (
    <div style={{ width: 20, display: 'flex', flexDirection: 'column', gap: 5 }}>
      <div style={{ ...bar, transform: open ? 'translateY(6px) rotate(45deg)' : 'none' }} />
      <div style={{ ...bar, opacity: open ? 0 : 1 }} />
      <div style={{ ...bar, transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none' }} />
    </div>
  );
}

export function NavHeader() {
  // eight items need more room than the old four, so the menu collapses earlier
  const isMobile = useIsMobile(1040);
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isMobile) setOpen(false);
  }, [isMobile]);

  const links = [
    home.showRooms !== false && { href: '/rooms', label: 'Sale' },
    classicalPage.visible !== false && { href: '/classical', label: 'Klasyka' },
    gearPage.visible !== false && { href: '/gear', label: 'Sprzęt' },
    home.showRentals !== false && { href: '/musicians', label: 'Muzycy Sesyjni' },
    home.showWork !== false && { href: '/work', label: 'Realizacje' },
    galleryPage.visible !== false && { href: '/gallery', label: 'Galeria' },
    crewPage.visible !== false && { href: '/crew', label: 'Ekipa' },
  ].filter(Boolean);

  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: isMobile ? '18px 20px' : '26px 52px',
          gap: 24,
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src={branding.logoMark} style={{ height: isMobile ? 36 : 50, display: 'block' }} alt="One Eleven Studio" />
        </Link>

        {isMobile ? (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Zamknij menu' : 'Otwórz menu'}
            aria-expanded={open}
            style={{
              all: 'unset',
              width: 40,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <MenuIcon open={open} />
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
            {links.map((l) => (
              <NavLink key={l.href} href={l.href} current={pathname === l.href}>
                {l.label}
              </NavLink>
            ))}
            {bookingPage.visible !== false && (
              <NavLink href="/book" accent>
                Rezerwacja
              </NavLink>
            )}
          </div>
        )}
      </div>

      {isMobile && (
        <div
          style={{
            overflow: 'hidden',
            maxHeight: open ? 520 : 0,
            transition: 'max-height .25s ease',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              padding: '20px 20px 28px',
              borderTop: '1px solid var(--border-soft)',
            }}
          >
            {links.map((l) => (
              <NavLink key={l.href} href={l.href} current={pathname === l.href} onClick={() => setOpen(false)} big>
                {l.label}
              </NavLink>
            ))}
            {bookingPage.visible !== false && (
              <NavLink href="/book" onClick={() => setOpen(false)} accent big>
                Rezerwacja
              </NavLink>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
