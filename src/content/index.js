function loadCollection(globResult) {
  return Object.keys(globResult)
    .sort()
    .map((key) => globResult[key])
    .filter((entry) => entry.visible !== false);
}

export const site = Object.values(
  import.meta.glob('../../content/site.json', { eager: true, import: 'default' })
)[0];

export const rooms = loadCollection(
  import.meta.glob('../../content/rooms/*.json', { eager: true, import: 'default' })
);

export const gearGroups = loadCollection(
  import.meta.glob('../../content/gear/*.json', { eager: true, import: 'default' })
);

export const musicians = loadCollection(
  import.meta.glob('../../content/musicians/*.json', { eager: true, import: 'default' })
);

export const crew = loadCollection(
  import.meta.glob('../../content/crew/*.json', { eager: true, import: 'default' })
);

export const stats = loadCollection(
  import.meta.glob('../../content/stats/*.json', { eager: true, import: 'default' })
);

export const portfolio = loadCollection(
  import.meta.glob('../../content/portfolio/*.json', { eager: true, import: 'default' })
);

export const testimonials = loadCollection(
  import.meta.glob('../../content/testimonials/*.json', { eager: true, import: 'default' })
);

export const workCategories = loadCollection(
  import.meta.glob('../../content/work-categories/*.json', { eager: true, import: 'default' })
);

export const galleries = loadCollection(
  import.meta.glob('../../content/gallery/*.json', { eager: true, import: 'default' })
);
