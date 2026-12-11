import { describe, expect, it } from "vitest";
import { newestRead } from "../src/arrival";

describe("Read.web's arrival (2026-12-11)", () => {
  const book = (id: string, lastRead: string | null, read = false, hidden = false) => ({ id, lastRead, read, hidden });

  it("opens what was read most recently on any device, a book or a serial", () => {
    const books = [book("a", "2026-12-10T08:00:00Z"), book("b", "2026-12-11T07:00:00Z")];
    expect(newestRead(books, [{ id: "rr-1", lastRead: Date.parse("2026-12-11T06:00:00Z") }])).toEqual({ kind: "book", id: "b" });
    expect(newestRead(books, [{ id: "rr-1", lastRead: Date.parse("2026-12-11T09:00:00Z") }])).toEqual({ kind: "serial", id: "rr-1" });
  });

  it("leaves out a book marked read or hidden, and is nothing when nothing was read", () => {
    const books = [book("old", "2026-12-01T08:00:00Z"), book("done", "2026-12-11T07:00:00Z", true), book("gone", "2026-12-11T08:00:00Z", false, true)];
    expect(newestRead(books, [])).toEqual({ kind: "book", id: "old" });
    expect(newestRead([book("never", null)], [{ id: "rr-1", lastRead: null }])).toBeNull();
  });
});
