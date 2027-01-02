import type { SupabaseClient } from "@supabase/supabase-js";
import { describe, expect, it, vi } from "vitest";
import { saveLog } from "./save-log";

const now = new Date("2026-12-29T23:30:00Z");

/** Stands in for Supabase: one signed-in user and their builder row. */
function fakeClient({
  user = { id: "user-1" } as { id: string } | null,
  builder = { handle: "ada", time_zone: "Africa/Lagos" } as object | null,
  insertError = null as object | null,
} = {}) {
  const insert = vi.fn(async () => ({ error: insertError }));
  const eq = vi.fn(() => ({
    maybeSingle: async () => ({ data: builder, error: null }),
  }));
  const client = {
    auth: { getUser: async () => ({ data: { user } }) },
    from: (table: string) =>
      table === "builders" ? { select: () => ({ eq }) } : { insert },
  } as unknown as SupabaseClient;
  return { client, insert, eq };
}

describe("saveLog", () => {
  it("saves a good log for the signed-in builder", async () => {
    const { client, insert, eq } = fakeClient();
    const result = await saveLog(client, { text: "Shipped it" }, now);

    expect(result.ok).toBe(true);
    expect(eq).toHaveBeenCalledWith("user_id", "user-1");
    expect(insert).toHaveBeenCalledWith({
      handle: "ada",
      date: "2026-12-30",
      text: "Shipped it",
    });
  });

  it("refuses when nobody is signed in", async () => {
    const { client, insert } = fakeClient({ user: null });
    for (const supabase of [client, null]) {
      const result = await saveLog(supabase, { text: "Hi" }, now);
      expect(result.ok).toBe(false);
    }
    expect(insert).not.toHaveBeenCalled();
  });

  it("refuses a user with no builder row", async () => {
    const { client, insert } = fakeClient({ builder: null });
    expect((await saveLog(client, { text: "Hi" }, now)).ok).toBe(false);
    expect(insert).not.toHaveBeenCalled();
  });

  it("doesn't save an empty or too long log", async () => {
    const { client, insert } = fakeClient();
    for (const text of ["  ", "a".repeat(281)]) {
      expect((await saveLog(client, { text }, now)).ok).toBe(false);
    }
    expect(insert).not.toHaveBeenCalled();
  });

  it("reports a log the database refused", async () => {
    const { client } = fakeClient({ insertError: { message: "denied" } });
    expect((await saveLog(client, { text: "Hi" }, now)).ok).toBe(false);
  });
});
