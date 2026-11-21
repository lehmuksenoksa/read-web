/**
 * Rules every book page gets, whatever the look. A word longer than a line breaks at the margin
 * (report #139, 2026-11-21: a run-together word ran out of its column across the next pages, as on
 * the phones); words that fit wrap and hyphenate as before. The book's text isn't changed.
 */
export const PAGE_CSS = `
:root body, :root body * { overflow-wrap: break-word !important; }
`;
