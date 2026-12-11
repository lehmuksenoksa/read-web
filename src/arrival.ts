// Read.web's arrival (2026-12-11, the user: Read.web is used rarely, almost always to go on with
// what's open on the phone): it opens the book or serial read most recently on any device.

export type Arrival = { kind: "book"; id: string } | { kind: "serial"; id: string };

/**
 * The book or serial read most recently on any device: books by their last read (an ISO time),
 * serials by theirs (milliseconds). A book marked read or hidden doesn't count; null when nothing
 * has been read.
 */
export function newestRead(
  books: { id: string; lastRead: string | null; read: boolean; hidden: boolean }[],
  serials: { id: string; lastRead: number | null }[],
): Arrival | null {
  let best: Arrival | null = null;
  let at = -Infinity;
  for (const b of books) {
    const t = b.lastRead ? Date.parse(b.lastRead) : NaN;
    if (!b.read && !b.hidden && Number.isFinite(t) && t > at) { at = t; best = { kind: "book", id: b.id }; }
  }
  for (const s of serials) {
    if (s.lastRead != null && s.lastRead > at) { at = s.lastRead; best = { kind: "serial", id: s.id }; }
  }
  return best;
}
