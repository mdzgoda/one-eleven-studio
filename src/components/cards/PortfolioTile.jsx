import { useState } from 'react';
import { usePlayer } from '../../context/PlayerContext';

export function PortfolioTile({ bg, caption, photo, audioSrc }) {
  const [hover, setHover] = useState(false);
  const { track, playing, play } = usePlayer();
  const isActive = track && track.caption === caption;
  const isPlaying = isActive && playing;
  const showOverlay = hover || isActive;

  return (
    <div>
      <button
        type="button"
        onClick={() => play({ bg, caption, photo, audioSrc })}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        aria-label={(isPlaying ? 'Pauza: ' : 'Odtwórz: ') + caption}
        style={{
          all: 'unset',
          display: 'block',
          width: '100%',
          position: 'relative',
          aspectRatio: '1',
          background: bg,
          border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-soft)'}`,
          marginBottom: 8,
          cursor: 'pointer',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >
        {photo && (
          <img
            src={photo}
            alt={caption}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: showOverlay ? 'none' : 'grayscale(1) contrast(1.05)',
              transition: 'filter .2s ease',
              display: 'block',
            }}
          />
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(11,11,12,.5)',
            opacity: showOverlay ? 1 : 0,
            transition: 'opacity .2s ease',
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: `1px solid ${isActive ? 'var(--accent)' : 'var(--cream)'}`,
              background: isActive ? 'var(--accent)' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--cream)',
            }}
          >
            {isPlaying ? (
              <div style={{ display: 'flex', gap: 3 }}>
                <div style={{ width: 3, height: 12, background: 'currentColor' }} />
                <div style={{ width: 3, height: 12, background: 'currentColor' }} />
              </div>
            ) : (
              <div
                style={{
                  width: 0,
                  height: 0,
                  borderTop: '7px solid transparent',
                  borderBottom: '7px solid transparent',
                  borderLeft: '11px solid currentColor',
                  marginLeft: 3,
                }}
              />
            )}
          </div>
        </div>
      </button>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: isActive ? 'var(--accent)' : 'var(--text-tertiary)' }}>{caption}</div>
    </div>
  );
}
