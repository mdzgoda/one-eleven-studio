import { useState } from 'react';
import { usePlayer } from '../../context/PlayerContext';
import { PlayIcon, PauseIcon } from '../player/PlayerBar';

// One recording in a list; shares the player with the bar at the top of the page
export function TrackRow({ bg, caption, photo, audioSrc }) {
  const [hover, setHover] = useState(false);
  const { track, playing, play } = usePlayer();
  const isActive = !!track && track.caption === caption;
  const isPlaying = isActive && playing;

  return (
    <button
      type="button"
      onClick={() => play({ bg, caption, photo, audioSrc })}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={(isPlaying ? 'Pauza: ' : 'Odtwórz: ') + caption}
      style={{
        all: 'unset',
        boxSizing: 'border-box',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 0',
        borderBottom: '1px solid var(--border-soft)',
        cursor: 'pointer',
      }}
    >
      <div style={{ width: 48, height: 48, flexShrink: 0, background: bg, border: '1px solid var(--border-soft)', overflow: 'hidden' }}>
        {photo && <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
      </div>
      <div style={{ flex: 1, minWidth: 0, fontFamily: 'var(--font-body)', fontSize: 15, color: isActive || hover ? 'var(--accent)' : 'var(--text-primary)', transition: 'color .15s ease' }}>
        {caption}
      </div>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: '50%',
          border: `1px solid ${isActive || hover ? 'var(--accent)' : 'var(--border-strong)'}`,
          background: isActive ? 'var(--accent)' : 'transparent',
          color: isActive ? 'var(--surface)' : 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {isPlaying ? <PauseIcon size={10} /> : <PlayIcon size={10} />}
      </div>
    </button>
  );
}
