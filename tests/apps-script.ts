import { createHash, randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

/**
 * Runs the real Code.gs against a small in-memory stand-in for the Google services it uses.
 * It checks our logic. It can't prove anything about a live Google deployment.
 */
type Cell = unknown;
export type Reply = { ok: boolean; saved?: boolean; duplicate?: boolean; code?: string; fields?: Record<string, string> };

export function loadBackend(properties: Record<string, string> = { SPREADSHEET_ID: "sheet" }) {
  const rows: Cell[][] = [Array(15).fill("header")];
  const cache = new Map<string, string>();
  const mails: Record<string, string>[] = [];
  const state = { mailFails: false, writeFails: false, lockFree: true, turnstileOk: true, lookups: 0 };

  /** Sheets drops one leading apostrophe and would evaluate a bare leading "=". */
  const store = (value: Cell): Cell => {
    if (typeof value !== "string") return value;
    if (value.startsWith("'")) return value.slice(1);
    return value.startsWith("=") ? { formula: value } : value;
  };
  const sheet = {
    getLastRow: () => rows.length,
    getMaxRows: () => 1000,
    getRange: (row: number, column: number) => ({
      setValues: ([values]: Cell[][]) => {
        if (state.writeFails) return;
        rows[row - 1] = values.map(store);
      },
      getValue: () => rows[row - 1]?.[column - 1] ?? "",
      createTextFinder: (text: string) => ({
        findNext: () => (rows.slice(1).some((r) => String(r[0]).includes(text)) ? {} : null),
      }),
    }),
  };

  const context = vm.createContext({
    console: { log() {}, error() {} },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet }), flush() {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (key: string) => properties[key] ?? null }) },
    CacheService: { getScriptCache: () => ({ get: (k: string) => cache.get(k) ?? null, put: (k: string, v: string) => void cache.set(k, v) }) },
    LockService: { getScriptLock: () => ({ tryLock: () => state.lockFree, releaseLock() {} }) },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput: (text: string) => ({ setMimeType: () => ({ text }) }),
    },
    MailApp: {
      sendEmail: (mail: Record<string, string>) => {
        if (state.mailFails) throw new Error("quota");
        mails.push(mail);
      },
    },
    UrlFetchApp: {
      fetch: () => {
        state.lookups += 1;
        return { getContentText: () => JSON.stringify({ success: state.turnstileOk }) };
      },
    },
    Utilities: {
      DigestAlgorithm: { SHA_256: "sha256" },
      Charset: { UTF_8: "utf8" },
      getUuid: randomUUID,
      computeDigest: (_: string, value: string) => [...new Int8Array(createHash("sha256").update(value, "utf8").digest())],
      formatDate: (date: Date, timeZone: string) => new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date),
      parseDate: (day: string) => new Date(`${day}T00:00:00+05:30`),
    },
  });
  vm.runInContext(readFileSync(join(import.meta.dirname, "../integrations/google-sheets/Code.gs"), "utf8"), context);

  const postRaw = (contents: string): Reply => {
    context.event = { postData: { contents } };
    return JSON.parse((vm.runInContext("doPost(event)", context) as { text: string }).text);
  };
  return {
    rows,
    mails,
    state,
    properties,
    postRaw,
    post: (body: object) => postRaw(JSON.stringify(body)),
    evaluate: <T>(code: string): T => JSON.parse(vm.runInContext(`JSON.stringify(${code})`, context) as string) as T,
    leads: () => rows.slice(1),
  };
}

export const sample = (changes: object = {}) => ({
  submissionId: randomUUID(),
  website: "",
  elapsedMs: 45_000,
  turnstileToken: "",
  fullName: "Sample Customer",
  businessName: "Sample Coaching",
  businessCategory: "Coaching institute",
  email: "sample@example.com",
  phone: "+91 98765 43210",
  requiredService: "Website",
  projectDescription: "We need a website with an admissions form.",
  meetingMode: "",
  meetingDate: "",
  ...changes,
});
