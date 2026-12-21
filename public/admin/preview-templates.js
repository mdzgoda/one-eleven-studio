/* global CMS, h */

function val(entry, path) {
  var v = entry.getIn(['data'].concat(path));
  if (v && typeof v.toJS === 'function') return v.toJS();
  return v;
}

function resolveAsset(getAsset, path) {
  if (!path) return '';
  try {
    var asset = getAsset(path);
    if (asset && typeof asset.toString === 'function') return asset.toString();
  } catch (e) {
    /* fall through to raw path */
  }
  return path;
}

function SectionLabel({ children }) {
  return h('div', { className: 'oes-preview-label' }, children);
}

function Frame({ children }) {
  return h('div', { style: { minHeight: '100%' } }, children);
}

function HiddenBadge() {
  return h(
    'span',
    {
      style: {
        marginLeft: 10,
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        color: 'var(--accent)',
        border: '1px solid var(--accent)',
        padding: '2px 7px',
        textTransform: 'uppercase',
        letterSpacing: '.05em',
      },
    },
    'Ukryte na stronie'
  );
}

function EntryFrame({ label, hidden, children }) {
  return h(
    Frame,
    null,
    h(SectionLabel, null, label, hidden && h(HiddenBadge)),
    h('div', { style: { opacity: hidden ? 0.4 : 1 } }, children)
  );
}

function SitePreview({ entry, getAsset }) {
  var logoSrc = resolveAsset(getAsset, val(entry, ['branding', 'logoMark']));
  var heroSrc = resolveAsset(getAsset, val(entry, ['home', 'heroImage']));
  var home = val(entry, ['home']) || {};
  var gearPage = val(entry, ['gearPage']) || {};
  var crewPage = val(entry, ['crewPage']) || {};
  var classicalPage = val(entry, ['classicalPage']) || {};
  var workPage = val(entry, ['workPage']) || {};
  var galleryPage = val(entry, ['galleryPage']) || {};
  var bookingPage = val(entry, ['bookingPage']) || {};
  var footer = val(entry, ['footer']) || {};
  var social = footer.socialLinks || [];

  return h(
    Frame,
    null,
    h(SectionLabel, null, 'Nagłówek (widoczny na każdej stronie)'),
    h(
      'div',
      { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 28px', borderBottom: '1px solid var(--border)' } },
      logoSrc ? h('img', { src: logoSrc, style: { height: 32 } }) : h('div', { style: { color: 'var(--text-quiet)', fontSize: 12 } }, 'brak logo'),
      h(
        'div',
        { style: { display: 'flex', gap: 20, fontFamily: 'var(--font-body)', fontSize: 12 } },
        h('span', null, 'Sale'),
        h('span', null, 'Klasyka'),
        h('span', null, 'Sprzęt'),
        h('span', null, 'Muzycy Sesyjni'),
        h('span', null, 'Realizacje'),
        h('span', null, 'Galeria'),
        h('span', null, 'Ekipa'),
        h('span', { style: { color: 'var(--accent)', border: '1px solid var(--accent)', padding: '3px 9px' } }, 'Rezerwacja')
      )
    ),

    h(SectionLabel, null, 'Hero — strona główna'),
    h(
      'div',
      { style: { position: 'relative', padding: '36px 28px', overflow: 'hidden' } },
      heroSrc &&
        h('img', {
          src: heroSrc,
          style: { position: 'absolute', top: 0, right: 0, width: '45%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.05)' },
        }),
      h(
        'div',
        { style: { position: 'relative', maxWidth: '52%' } },
        h(
          'div',
          { style: { fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.1em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 14 } },
          home.eyebrow
        ),
        h(
          'h1',
          { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 32, lineHeight: 1.1, margin: '0 0 14px', letterSpacing: '-.01em' } },
          home.heroTitleLine1,
          h('br'),
          home.heroTitleLine2
        ),
        h('p', { style: { fontSize: 13, lineHeight: 1.5, color: 'var(--text-secondary)', margin: '0 0 18px' } }, home.heroText),
        h(
          'div',
          { style: { display: 'flex', gap: 10 } },
          h(
            'span',
            { style: { background: 'var(--accent)', color: 'var(--surface)', fontWeight: 600, fontSize: 12, padding: '10px 16px' } },
            home.primaryButtonLabel
          ),
          h(
            'span',
            { style: { border: '1px solid var(--border-strong)', color: 'var(--text-primary)', fontSize: 12, padding: '10px 16px' } },
            home.secondaryButtonLabel
          )
        )
      )
    ),

    h(SectionLabel, null, 'Nagłówki sekcji — strona główna'),
    h(
      'div',
      { style: { padding: '18px 28px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, fontSize: 12 } },
      h('div', { style: { opacity: home.showRooms === false ? 0.4 : 1 } }, h('span', { style: { color: 'var(--accent)' } }, home.roomsEyebrow), ' — ', home.roomsTitle, home.showRooms === false && h(HiddenBadge)),
      h('div', { style: { opacity: gearPage.visible === false ? 0.4 : 1 } }, h('span', { style: { color: 'var(--accent)' } }, home.gearEyebrow), gearPage.visible === false && h(HiddenBadge)),
      h('div', { style: { opacity: home.showRentals === false ? 0.4 : 1 } }, h('span', { style: { color: 'var(--accent)' } }, home.rentEyebrow), ' — ', home.rentTitle, home.rentBody && h('p', { style: { color: 'var(--text-tertiary)', margin: '6px 0 0', lineHeight: 1.5, whiteSpace: 'pre-line' } }, home.rentBody), home.showRentals === false && h(HiddenBadge)),
      h('div', { style: { opacity: crewPage.visible === false ? 0.4 : 1 } }, h('span', { style: { color: 'var(--accent)' } }, home.crewEyebrow), ' — ', home.crewTitle, crewPage.visible === false && h(HiddenBadge)),
      h('div', { style: { opacity: home.showTestimonials === false ? 0.4 : 1 } }, h('span', { style: { color: 'var(--accent)' } }, home.testimonialsEyebrow), home.showTestimonials === false && h(HiddenBadge)),
      h('div', { style: { opacity: home.showWork === false ? 0.4 : 1 } }, h('span', { style: { color: 'var(--accent)' } }, workPage.eyebrow), ' — statystyki i portfolio', home.showWork === false && h(HiddenBadge)),
      h('div', { style: { opacity: classicalPage.visible === false ? 0.4 : 1 } }, h('span', { style: { color: 'var(--accent)' } }, classicalPage.eyebrow), ' — ', classicalPage.title, classicalPage.visible === false && h(HiddenBadge)),
      h('div', { style: { opacity: bookingPage.visible === false ? 0.4 : 1 } }, home.ctaTitle, ' · ', h('span', { style: { color: 'var(--accent)' } }, home.ctaButtonLabel), bookingPage.visible === false && h(HiddenBadge))
    ),

    h(SectionLabel, null, 'Strona: Sprzęt (/gear)', gearPage.visible === false && h(HiddenBadge)),
    h(
      'div',
      { style: { padding: '18px 28px', opacity: gearPage.visible === false ? 0.4 : 1 } },
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8 } }, gearPage.eyebrow),
      h('h2', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, margin: '0 0 8px' } }, gearPage.title),
      h('p', { style: { fontSize: 13, color: 'var(--text-secondary)', margin: 0 } }, gearPage.subtitle)
    ),

    h(SectionLabel, null, 'Strona: Klasyka (/classical)', classicalPage.visible === false && h(HiddenBadge)),
    h(
      'div',
      { style: { padding: '18px 28px', opacity: classicalPage.visible === false ? 0.4 : 1 } },
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8 } }, classicalPage.eyebrow),
      h('h2', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, margin: '0 0 10px' } }, classicalPage.title),
      h('p', { style: { fontSize: 13, color: 'var(--text-secondary)', margin: '0 0 12px', lineHeight: 1.5, whiteSpace: 'pre-line' } }, classicalPage.intro),
      h('div', { style: { fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.7 } },
        [classicalPage.spaceHeading, classicalPage.audienceHeading, classicalPage.whyHeading].filter(Boolean).map(function (t, i) { return h('div', { key: i }, '• ', t); })
      ),
      h('div', { style: { fontSize: 12, color: 'var(--text-quiet)', marginTop: 10 } }, 'Zdjęcia sali: ', (classicalPage.photos || []).length, ' · Przycisk: ', classicalPage.ctaLabel)
    ),

    h(SectionLabel, null, 'Strona: Realizacje (/work)', home.showWork === false && h(HiddenBadge)),
    h(
      'div',
      { style: { padding: '18px 28px', opacity: home.showWork === false ? 0.4 : 1 } },
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8 } }, workPage.eyebrow),
      h('h2', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, margin: 0 } }, workPage.title)
    ),

    h(SectionLabel, null, 'Strona: Galeria (/gallery)', galleryPage.visible === false && h(HiddenBadge)),
    h(
      'div',
      { style: { padding: '18px 28px', opacity: galleryPage.visible === false ? 0.4 : 1 } },
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8 } }, galleryPage.eyebrow),
      h('h2', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, margin: 0 } }, galleryPage.title)
    ),

    h(SectionLabel, null, 'Strona: Ekipa (/crew)', crewPage.visible === false && h(HiddenBadge)),
    h(
      'div',
      { style: { padding: '18px 28px', opacity: crewPage.visible === false ? 0.4 : 1 } },
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8 } }, crewPage.eyebrow),
      h('h2', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, margin: 0 } }, crewPage.title)
    ),

    h(SectionLabel, null, 'Strona: Rezerwacja (/book)', bookingPage.visible === false && h(HiddenBadge)),
    h(
      'div',
      { style: { padding: '18px 28px', opacity: bookingPage.visible === false ? 0.4 : 1 } },
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8 } }, bookingPage.eyebrow),
      h('h2', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, margin: '0 0 8px' } }, bookingPage.title),
      h('p', { style: { fontSize: 13, color: 'var(--text-secondary)', margin: '0 0 8px' } }, bookingPage.subtitle),
      h('p', { style: { fontSize: 13, color: 'var(--text-tertiary)', margin: '0 0 8px' } }, 'Rodzaje sesji: ', (bookingPage.sessionTypes || []).join(' / ')),
      h('p', { style: { fontSize: 12, color: 'var(--text-quiet)', margin: 0 } }, '(po wysłaniu formularza): ', bookingPage.thankYou)
    ),

    h(SectionLabel, null, 'Stopka (widoczna na każdej stronie)'),
    h(
      'div',
      { style: { padding: '24px 28px', borderTop: '1px solid var(--border)', display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 20, fontSize: 12 } },
      h(
        'div',
        null,
        logoSrc && h('img', { src: logoSrc, style: { height: 18, marginBottom: 8 } }),
        h('p', { style: { color: 'var(--text-tertiary)', margin: 0, lineHeight: 1.5 } }, footer.tagline)
      ),
      h(
        'div',
        null,
        h('div', { style: { color: 'var(--accent)', textTransform: 'uppercase', fontSize: 10, marginBottom: 8 } }, footer.visitHeading),
        h('div', { style: { color: 'var(--text-secondary)', lineHeight: 1.7 } }, footer.addressLine1, h('br'), footer.addressLine2, h('br'), footer.hours)
      ),
      h(
        'div',
        null,
        h('div', { style: { color: 'var(--accent)', textTransform: 'uppercase', fontSize: 10, marginBottom: 8 } }, footer.bookingHeading),
        h('div', { style: { color: 'var(--text-secondary)', lineHeight: 1.7 } }, footer.email, h('br'), footer.phone, footer.website && [h('br', { key: 'br' }), footer.website])
      ),
      h(
        'div',
        null,
        h('div', { style: { color: 'var(--accent)', textTransform: 'uppercase', fontSize: 10, marginBottom: 8 } }, footer.followHeading),
        h(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: 4 } },
          social.map(function (s, i) {
            return h('span', { key: i, style: { color: 'var(--text-secondary)' } }, s.label);
          })
        )
      )
    ),
    h(
      'div',
      { style: { padding: '10px 28px 24px', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-quiet)' } },
      h('span', null, footer.copyright),
      h('span', null, footer.availabilityNote)
    )
  );
}

function RoomPreview({ entry }) {
  var d = val(entry, []) || {};
  return h(
    EntryFrame,
    { label: 'Karta sali — sekcja "Sale" na stronie głównej', hidden: d.visible === false },
    h(
      'div',
      { style: { padding: '28px 24px', maxWidth: 360 } },
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-quiet)', marginBottom: 14 } }, d.label),
      h('h3', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, margin: '0 0 12px' } }, d.name),
      h('p', { style: { fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)', margin: '0 0 16px' } }, d.description),
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-quiet)' } }, d.specs)
    )
  );
}

function GearPreview({ entry }) {
  var d = val(entry, []) || {};
  var items = d.items || [];
  return h(
    EntryFrame,
    { label: 'Grupa sprzętu — strona i sekcja "Sprzęt"', hidden: d.visible === false },
    h(
      'div',
      { style: { padding: '28px 24px' } },
      h('div', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, marginBottom: 12 } }, d.title),
      h(
        'div',
        { style: { display: 'flex', flexWrap: 'wrap', gap: 8 } },
        items.map(function (item, i) {
          return h(
            'span',
            { key: i, style: { fontFamily: 'var(--font-body)', fontSize: 13, padding: '7px 13px', border: '1px solid var(--border-strong)', color: 'var(--text-secondary)' } },
            item
          );
        })
      )
    )
  );
}

function makePersonPreview(label) {
  return function PersonPreview({ entry, getAsset }) {
    var d = val(entry, []) || {};
    var photoSrc = resolveAsset(getAsset, d.photoSrc);
    return h(
      EntryFrame,
      { label: label, hidden: d.visible === false },
      h(
        'div',
        { style: { padding: '28px 24px', maxWidth: 320 } },
        photoSrc &&
          h(
            'div',
            { style: { width: '100%', aspectRatio: '1', background: 'var(--surface-media)', marginBottom: 16, overflow: 'hidden' } },
            h('img', { src: photoSrc, style: { width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1)' } })
          ),
        h('div', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, marginBottom: 4 } }, d.name),
        h('div', { style: { fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--accent)', marginBottom: 10 } }, d.role),
        h('p', { style: { fontSize: 13, color: 'var(--text-tertiary)', lineHeight: 1.5, margin: 0, whiteSpace: 'pre-line' } }, d.bio),
        d.awards && d.awards.length > 0 && h(
          'div',
          { style: { marginTop: 16 } },
          h('div', { style: { fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 8 } }, 'Wybrane nagrody i wyróżnienia'),
          d.awards.map(function (a, i) {
            return h('div', { key: i, style: { fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.5, marginBottom: 6 } }, a);
          })
        ),
        d.sections && d.sections.map(function (sec, i) {
          return h(
            'div',
            { key: 's' + i, style: { marginTop: 16 } },
            h('div', { style: { fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 8 } }, sec.heading),
            (sec.items || []).map(function (it, j) {
              return h('div', { key: j, style: { fontSize: 12, color: 'var(--text-tertiary)', lineHeight: 1.5, marginBottom: 6 } }, it);
            })
          );
        })
      )
    );
  };
}

function StatPreview({ entry }) {
  var d = val(entry, []) || {};
  return h(
    EntryFrame,
    { label: 'Statystyka — sekcja "Realizacje" na stronie głównej', hidden: d.visible === false },
    h(
      'div',
      { style: { padding: '28px 24px' } },
      h('div', { style: { fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 40, color: 'var(--accent)' } }, d.value),
      h('div', { style: { fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '.06em', marginTop: 8 } }, d.label)
    )
  );
}

function PortfolioPreview({ entry, getAsset }) {
  var d = val(entry, []) || {};
  var photoSrc = resolveAsset(getAsset, d.photo);
  return h(
    EntryFrame,
    { label: 'Kafelek portfolio — sekcja i strona "Realizacje"', hidden: d.visible === false },
    h(
      'div',
      { style: { padding: '28px 24px', maxWidth: 180 } },
      h(
        'div',
        { style: { aspectRatio: '1', background: d.bg || '#1a1a1a', border: '1px solid var(--border-soft)', marginBottom: 8, overflow: 'hidden' } },
        photoSrc && h('img', { src: photoSrc, style: { width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.05)' } })
      ),
      h('div', { style: { fontFamily: 'var(--font-body)', fontSize: 11, color: 'var(--text-tertiary)' } }, d.caption),
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-quiet)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '.05em' } }, d.category ? 'Kategoria: ' + d.category : 'Bez kategorii'),
      h(
        'div',
        { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: d.audioSrc ? 'var(--accent)' : 'var(--text-quiet)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '.05em' } },
        d.audioSrc ? 'Prawdziwe audio podpięte' : 'Bez pliku — odtwarzanie symulowane'
      )
    )
  );
}

function WorkCategoryPreview({ entry }) {
  var d = val(entry, []) || {};
  return h(
    EntryFrame,
    { label: 'Kategoria nagrań — strona "Realizacje"', hidden: d.visible === false },
    h(
      'div',
      { style: { padding: '28px 24px' } },
      h('h3', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, margin: '0 0 10px' } }, d.name),
      d.intro && h('p', { style: { fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 } }, d.intro)
    )
  );
}

function GalleryAlbumPreview({ entry, getAsset }) {
  var d = val(entry, []) || {};
  var photos = d.photos || [];
  return h(
    EntryFrame,
    { label: 'Album — strona "Galeria"', hidden: d.visible === false },
    h(
      'div',
      { style: { padding: '28px 24px' } },
      h('h3', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, margin: '0 0 10px' } }, d.name),
      d.intro && h('p', { style: { fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 16px' } }, d.intro),
      h('div', { style: { fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-quiet)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 10 } }, 'Zdjęcia w albumie: ' + photos.length),
      h(
        'div',
        { style: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 } },
        photos.map(function (p, i) {
          var src = resolveAsset(getAsset, p && p.photo);
          return h('div', { key: i, style: { aspectRatio: '1', background: 'var(--surface-media)', overflow: 'hidden' } }, src && h('img', { src: src, style: { width: '100%', height: '100%', objectFit: 'cover' } }));
        })
      )
    )
  );
}

function TestimonialPreview({ entry }) {
  var d = val(entry, []) || {};
  return h(
    EntryFrame,
    { label: 'Opinia — sekcja "W Ich Słowach" na stronie głównej', hidden: d.visible === false },
    h(
      'div',
      { style: { padding: '28px 24px', maxWidth: 420 } },
      h('div', { style: { fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 20, lineHeight: 1.4, marginBottom: 14 } }, d.quote),
      h('div', { style: { fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--text-tertiary)' } }, d.attribution)
    )
  );
}

CMS.registerPreviewStyle('preview.css');
CMS.registerPreviewTemplate('site', SitePreview);
CMS.registerPreviewTemplate('rooms', RoomPreview);
CMS.registerPreviewTemplate('gear', GearPreview);
CMS.registerPreviewTemplate('crew', makePersonPreview('Karta osoby — sekcja "Ekipa" i strona "Ekipa"'));
CMS.registerPreviewTemplate('musicians', makePersonPreview('Karta muzyka — sekcja i strona "Muzycy Sesyjni"'));
CMS.registerPreviewTemplate('stats', StatPreview);
CMS.registerPreviewTemplate('gallery', GalleryAlbumPreview);
CMS.registerPreviewTemplate('workCategories', WorkCategoryPreview);
CMS.registerPreviewTemplate('portfolio', PortfolioPreview);
CMS.registerPreviewTemplate('testimonials', TestimonialPreview);
