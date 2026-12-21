import { usePlayer } from '../../context/PlayerContext';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { IconButton, PlayIcon, PauseIcon, ScrubBar, fmtTime } from './PlayerBar';

// Player shown at the top of the Realizacje page. Shares state with the fixed
// PlayerBar, so picking a cover below simply changes what this one shows.
export function InlinePlayer({ tracks }) {
  const { track, playing, elapsed, duration, play, toggle, seek } = usePlayer();
  const sm = useBreakpoint() === 'sm';
  const current = track || tracks[0];
  if (!current) return null;
  const started = !!track;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: sm ? 14 : 22,
        padding: sm ? 14 : 20,
        background: 'var(--surface-alt)',
        border: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          width: sm ? 52 : 72,
          height: sm ? 52 : 72,
          flexShrink: 0,
          background: current.bg,
          border: '1px solid var(--border-soft)',
          overflow: 'hidden',
        }}
      >
        {current.photo && (
          <img
            src={current.photo}
            alt={current.caption}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: playing ? 'none' : 'grayscale(1) contrast(1.05)', transition: 'filter .2s ease', display: 'block' }}
          />
        )}
      </div>
      <IconButton onClick={() => (started ? toggle() : play(current))} label={playing ? 'Pauza' : 'Odtwórz'} active={playing}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </IconButton>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: sm ? 14 : 16,
            color: 'var(--text-primary)',
            marginBottom: 8,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {current.caption}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: sm ? 8 : 12 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-tertiary)', minWidth: 30 }}>{fmtTime(started ? elapsed : 0)}</span>
          <ScrubBar elapsed={started ? elapsed : 0} duration={started ? duration : 0} onSeek={seek} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-tertiary)', minWidth: 30, textAlign: 'right' }}>
            {started && duration ? fmtTime(duration) : '–:––'}
          </span>
        </div>
      </div>
    </div>
  );
}
