// Layout from DiscMaster's core/src/sector.rs (CD-ROM XA, Mode 2 Form 2).
export const FIELDS = [
  { name: 'Sync', bytes: 12 },
  { name: 'Header', bytes: 4 },
  { name: 'Subheader', bytes: 8 },
  { name: 'Video data', bytes: 2324 },
  { name: 'Error check', bytes: 4 },
];
export const SECTOR_SIZE = 2352;
export const PAYLOAD = 2324;
/** A Video CD plays 75 sectors each second. */
export const PER_SECOND = 75;

export function recover(damaged: number) {
  const saved = PER_SECOND - damaged;
  return { saved, bytes: saved * PAYLOAD, lostMs: Math.round((damaged / PER_SECOND) * 1000) };
}
