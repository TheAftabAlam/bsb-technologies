import { describe, expect, it, vi } from "vitest";
import { industries } from "@/data/industries";
import { projects } from "@/data/products";
import { solutions } from "@/data/solutions";
import { emptyEnquiry, enquiryFromParams, enquiryHref, submitEnquiry, validateEnquiry } from "@/lib/enquiry";
import { loadBackend, sample } from "./apps-script";

const json = (body: unknown) => new Response(JSON.stringify(body));
const fast = { retryDelayMs: 0 };

describe("enquiry form rules", () => {
  it("asks for the seven required fields and nothing else", () => {
    expect(Object.keys(validateEnquiry(emptyEnquiry)).sort()).toEqual(
      ["businessCategory", "businessName", "email", "fullName", "phone", "projectDescription", "requiredService"].sort(),
    );
    const { fullName, businessName, businessCategory, email, phone, requiredService, projectDescription } = sample();
    expect(validateEnquiry({ ...emptyEnquiry, fullName, businessName, businessCategory, email, phone, requiredService, projectDescription })).toEqual({});
  });

  it("prefills from a link and ignores unknown or unsafe values", () => {
    const read = (href: string) => enquiryFromParams(new URL(href, "https://x.example").searchParams);
    const values = read(enquiryHref({ service: "E-commerce", category: "Retail shop", about: "E-commerce Development" }));
    expect(values).toMatchObject({ requiredService: "E-commerce", businessCategory: "Retail shop" });
    expect(values.projectDescription).toContain("E-commerce Development");
    expect(read("/contact/?service=Hack&category=<b>&about=%3Cscript%3E").requiredService).toBe("");
    expect(read("/contact/?about=%3Cscript%3E").projectDescription).not.toContain("<");
  });
});

describe("submitting", () => {
  it("reports saved only when the backend confirms the row", async () => {
    for (const body of [{ ok: true }, { saved: true }, {}, null, { ok: "true", saved: true }])
      expect((await submitEnquiry("https://x", sample(), { ...fast, fetcher: async () => json(body) })).status).toBe("failed");
    expect((await submitEnquiry("https://x", sample(), { fetcher: async () => json({ ok: true, saved: true }) })).status).toBe("saved");
  });

  it("fails honestly when no endpoint is configured", async () => {
    const fetcher = vi.fn();
    expect((await submitEnquiry("", sample(), { fetcher })).status).toBe("failed");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("creates one row when the save works but the reply is lost", async () => {
    const backend = loadBackend();
    let calls = 0;
    const fetcher = (async (_url: string, init: RequestInit) => {
      const reply = backend.postRaw(init.body as string);
      if (++calls === 1) throw new TypeError("connection lost");
      return json(reply);
    }) as typeof fetch;
    expect((await submitEnquiry("https://x", sample(), { ...fast, fetcher })).status).toBe("saved");
    expect(calls).toBe(2);
    expect(backend.leads()).toHaveLength(1);
  });

  it("sends a simple request that needs no preflight, and never no-cors", async () => {
    const fetcher = vi.fn<typeof fetch>(async () => json({ ok: true, saved: true }));
    await submitEnquiry("https://x", sample(), { fetcher });
    const init = fetcher.mock.calls[0][1];
    expect(init?.mode).toBeUndefined();
    expect(new Headers(init?.headers).get("content-type")).toMatch(/^text\/plain/);
  });
});

describe("content", () => {
  it("has unique slugs and links industries to real projects", () => {
    for (const list of [solutions, industries, projects]) expect(new Set(list.map((item) => item.slug)).size).toBe(list.length);
    for (const item of [...industries, ...solutions]) if (item.product) expect(projects.map((p) => p.slug)).toContain(item.product);
  });
});
