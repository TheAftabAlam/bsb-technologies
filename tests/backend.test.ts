import { describe, expect, it } from "vitest";
import * as web from "@/lib/enquiry";
import { loadBackend, sample } from "./apps-script";

describe("Google Sheets backend", () => {
  it("uses the same options and limits as the website form", () => {
    const { evaluate } = loadBackend();
    expect(evaluate("BUSINESS_CATEGORIES")).toEqual([...web.BUSINESS_CATEGORIES]);
    expect(evaluate("REQUIRED_SERVICES")).toEqual([...web.REQUIRED_SERVICES]);
    expect(evaluate("MEETING_MODES")).toEqual([...web.MEETING_MODES]);
    expect(evaluate("LIMITS")).toEqual({ ...web.LIMITS });
    expect(evaluate("[MIN_DESCRIPTION, MAX_MEETING_DAYS]")).toEqual([web.MIN_DESCRIPTION, web.MAX_MEETING_DAYS]);
  });

  it("saves one row with all 15 columns, status New and empty owner fields", () => {
    const backend = loadBackend();
    expect(backend.post(sample({ meetingMode: "Video call", meetingDate: web.indiaDate(3) }))).toEqual({ ok: true, saved: true });
    const [row] = backend.leads();
    expect(row).toHaveLength(15);
    expect(row[0]).toMatch(/^BSB-\d{8}-[0-9A-F]{10}$/);
    expect(row.slice(3, 11)).toEqual(["Sample Customer", "Sample Coaching", "Coaching institute", "sample@example.com", "+91 98765 43210", "Website", "We need a website with an admissions form.", "Video call"]);
    expect(row.slice(12)).toEqual(["New", "", ""]);
  });

  it("ignores attempts to set internal fields", () => {
    const backend = loadBackend();
    backend.post(sample({ leadStatus: "Converted", "Lead Status": "Converted", internalNotes: "x", leadId: "mine" }));
    expect(backend.leads()[0].slice(12)).toEqual(["New", "", ""]);
    expect(backend.leads()[0][0]).not.toBe("mine");
  });

  it("recognises a retry, even when the details are sent much later", () => {
    const backend = loadBackend();
    const enquiry = sample();
    backend.post(enquiry);
    expect(backend.post(enquiry)).toEqual({ ok: true, saved: true, duplicate: true });
    expect(backend.leads()).toHaveLength(1);
  });

  it("recognises the same details sent again after a page reload", () => {
    const backend = loadBackend();
    backend.post(sample());
    expect(backend.post(sample()).duplicate).toBe(true);
    expect(backend.leads()).toHaveLength(1);
  });

  it.each(["=IMPORTXML(1)", "+cmd|' /C calc'!A0", "-2+3+cmd", "@SUM(A1)"])("stores %s as harmless text", (attack) => {
    const backend = loadBackend();
    backend.post(sample({ fullName: attack, businessName: attack, projectDescription: `${attack} padding text` }));
    const [row] = backend.leads();
    expect(row[3]).toBe(`'${attack}`);
    expect(row[4]).toBe(`'${attack}`);
    expect(row[9]).toBe(`'${attack} padding text`);
  });

  it("returns a message for each invalid field and saves nothing", () => {
    const backend = loadBackend();
    const reply = backend.post(sample({ fullName: "", businessName: "x".repeat(121), businessCategory: "Bank", email: "a@b", phone: "12345", requiredService: "", projectDescription: "hi", meetingMode: "Fax", meetingDate: "2020-01-01" }));
    expect(reply.code).toBe("validation");
    expect(Object.keys(reply.fields ?? {})).toHaveLength(9);
    expect(backend.leads()).toHaveLength(0);
  });

  it("rejects impossible dates, wrong types, broken JSON and oversized bodies", () => {
    const backend = loadBackend();
    expect(backend.post(sample({ meetingDate: "2099-02-31" })).fields).toHaveProperty("meetingDate");
    expect(backend.post(sample({ fullName: { a: 1 } })).fields).toHaveProperty("fullName");
    expect(backend.postRaw("{oops").code).toBe("bad_request");
    expect(backend.postRaw("[]").code).toBe("bad_request");
    expect(backend.post(sample({ projectDescription: "x".repeat(25_000) })).code).toBe("bad_request");
    expect(backend.post(sample({ submissionId: "1" })).code).toBe("bad_request");
    expect(backend.leads()).toHaveLength(0);
  });

  it("turns away the honeypot and instant submissions", () => {
    const backend = loadBackend();
    expect(backend.post(sample({ website: "http://spam.example" })).code).toBe("rejected");
    expect(backend.post(sample({ elapsedMs: 300 })).code).toBe("rejected");
    expect(backend.post(sample({ elapsedMs: undefined })).code).toBe("rejected");
    expect(backend.leads()).toHaveLength(0);
  });

  it("limits enquiries per contact and overall", () => {
    const one = loadBackend();
    for (let i = 0; i < 7; i++) one.post(sample({ projectDescription: `Different project number ${i}` }));
    expect(one.leads()).toHaveLength(5);

    const many = loadBackend();
    for (let i = 0; i < 35; i++) many.post(sample({ email: `person${i}@example.com`, phone: `98765${10000 + i}` }));
    expect(many.leads()).toHaveLength(30);
  });

  it("never reports success when the row was not written", () => {
    const backend = loadBackend();
    backend.state.writeFails = true;
    expect(backend.post(sample())).toEqual({ ok: false, code: "error" });
  });

  it("asks for a retry when another save holds the lock", () => {
    const backend = loadBackend();
    backend.state.lockFree = false;
    expect(backend.post(sample()).code).toBe("busy");
  });

  it("keeps the enquiry when the notification email fails", () => {
    const backend = loadBackend({ SPREADSHEET_ID: "sheet", NOTIFY_EMAIL: "owner@example.com" });
    backend.state.mailFails = true;
    expect(backend.post(sample())).toEqual({ ok: true, saved: true });
    expect(backend.leads()).toHaveLength(1);
  });

  it("emails the owner once when notifications are on", () => {
    const backend = loadBackend({ SPREADSHEET_ID: "sheet", NOTIFY_EMAIL: "owner@example.com" });
    const enquiry = sample();
    backend.post(enquiry);
    backend.post(enquiry);
    expect(backend.mails).toHaveLength(1);
    expect(backend.mails[0]).toMatchObject({ to: "owner@example.com", replyTo: "sample@example.com" });
  });

  it("checks Turnstile when configured, but not for a retry of a saved enquiry", () => {
    const backend = loadBackend({ SPREADSHEET_ID: "sheet", TURNSTILE_SECRET: "secret" });
    expect(backend.post(sample()).code).toBe("captcha");
    const enquiry = sample({ turnstileToken: "token" });
    expect(backend.post(enquiry).saved).toBe(true);
    backend.state.turnstileOk = false;
    expect(backend.post(enquiry).duplicate).toBe(true);
    expect(backend.state.lookups).toBe(1);
  });

  it("reports an error, not success, before setup() has run", () => {
    expect(loadBackend({}).post(sample())).toEqual({ ok: false, code: "error" });
  });
});
