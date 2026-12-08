/**
 * Rules every book page gets, whatever the look. A word longer than a line breaks at the margin
 * (report #139, 2026-11-21: a run-together word ran out of its column across the next pages, as on
 * the phones); words that fit wrap and hyphenate as before. The book's text isn't changed. A
 * paragraph holding an image isn't indented (report #141, 2026-12-08: a map as wide as the column,
 * pushed right by the indent, stuck out past the last page of its part, and next page stayed put).
 */
export const PAGE_CSS = `
:root body, :root body * { overflow-wrap: break-word !important; }
:root:root:root:root p:has(img) { text-indent: 0 !important; }
`;
