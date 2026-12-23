import Fuse from 'fuse.js';

export interface Notice { title: string; department: string; date: string }

// Same options as ims_app/src/lib/search/fuse_indexer.ts, without the publisher field.
export const createIndex = (notices: Notice[]) =>
  new Fuse(notices, {
    keys: [
      { name: 'title', weight: 0.6 },
      { name: 'department', weight: 0.25 },
      { name: 'date', weight: 0.05 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
