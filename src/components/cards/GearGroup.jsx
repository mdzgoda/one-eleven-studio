import { Tag } from '../core/Tag';

function Tags({ items }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {items.map((i) => (
        <Tag key={i}>{i}</Tag>
      ))}
    </div>
  );
}

// One gear group: a title, its items and optional titled subgroups
export function GearGroup({ title, items = [], sections = [], titleSize = 18 }) {
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: titleSize, marginBottom: 14 }}>{title}</div>
      {items.length > 0 && <Tags items={items} />}
      {sections.map((s) => (
        <div key={s.heading} style={{ marginTop: 14 }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--text-tertiary)', marginBottom: 8 }}>
            {s.heading}
          </div>
          <Tags items={s.items || []} />
        </div>
      ))}
    </div>
  );
}
