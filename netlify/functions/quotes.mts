import type { Config, Context } from "@netlify/functions";
import {
  ALLOWED_STATUSES,
  dispatchNotifications,
  EMAIL_RE,
  generateUniqueRefId,
  getQuotesStore,
  isAuthenticated,
  jsonResponse,
  listAllQuotes,
  type QuoteRecord,
  type QuoteStatus,
} from "../../lib/quotes-store.ts";

export default async (req: Request, context: Context) => {
  const method = req.method.toUpperCase();
  const refParam = (context.params?.refId || "").trim().toUpperCase();

  // Public quote creation
  if (method === "POST" && !refParam) {
    let data: Record<string, unknown>;
    try {
      data = (await req.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse({ error: "Invalid request payload." }, 400);
    }

    if (String(data.company_website || "").trim()) {
      return jsonResponse({ ok: true, ref_id: "KM-0000" }, 201);
    }

    const name = String(data.name || "").trim().slice(0, 120);
    const brand = String(data.brand || "").trim().slice(0, 140);
    const email = String(data.email || "").trim().slice(0, 160);
    const phone = String(data.phone || "").trim().slice(0, 60);
    const social_url = String(data.social_url || "").trim().slice(0, 240);
    const budget = String(data.budget || "₹50k – ₹1.5L/mo").trim().slice(0, 80);
    const timeline = String(data.timeline || "Immediately").trim().slice(0, 80);
    const brief = String(data.brief || "").trim().slice(0, 2500);
    const source = String(data.source || "web").trim().slice(0, 40);

    const rawServices = Array.isArray(data.services)
      ? data.services
      : data.services
        ? [data.services]
        : [];
    const services = rawServices
      .map((s) => String(s).trim().slice(0, 80))
      .filter(Boolean)
      .slice(0, 10);

    if (!name || !brand || !email || !phone) {
      return jsonResponse(
        { error: "Name, brand, work email, and WhatsApp/phone are required." },
        400
      );
    }
    if (!EMAIL_RE.test(email)) {
      return jsonResponse({ error: "Please provide a valid email address." }, 400);
    }

    const store = getQuotesStore();
    const ref_id = await generateUniqueRefId();
    const nowIso = new Date().toISOString();

    const quote: QuoteRecord = {
      ref_id,
      name,
      brand,
      email,
      phone,
      social_url,
      services: services.length > 0 ? services : ["Custom Inquiry"],
      budget,
      timeline,
      brief,
      source,
      status: "new",
      notes: "",
      created_at: nowIso,
      updated_at: nowIso,
    };

    await store.setJSON(`quotes/${ref_id}`, quote);
    context.waitUntil(dispatchNotifications(quote));

    return jsonResponse({ ok: true, ref_id, quote }, 201);
  }

  // Admin-only routes below
  if (!isAuthenticated(context)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  if (method === "GET" && !refParam) {
    const quotes = await listAllQuotes();
    const stats = {
      total: quotes.length,
      new: quotes.filter((q) => q.status === "new").length,
      contacted: quotes.filter((q) => q.status === "contacted").length,
      proposal_sent: quotes.filter((q) => q.status === "proposal_sent").length,
      won: quotes.filter((q) => q.status === "won").length,
      archived: quotes.filter((q) => q.status === "archived").length,
    };
    return jsonResponse({ quotes, stats });
  }

  if (method === "PATCH" && refParam) {
    let data: Record<string, unknown>;
    try {
      data = (await req.json()) as Record<string, unknown>;
    } catch {
      return jsonResponse({ error: "Invalid JSON body" }, 400);
    }

    const status = String(data.status || "").trim();
    const notes = String(data.notes || "").trim().slice(0, 3000);
    if (status && !ALLOWED_STATUSES.has(status)) {
      return jsonResponse({ error: "Invalid status value" }, 400);
    }

    const store = getQuotesStore();
    const existing = (await store.get(`quotes/${refParam}`, {
      type: "json",
    })) as QuoteRecord | null;
    if (!existing) {
      return jsonResponse({ error: "Quote query not found" }, 404);
    }

    const updated: QuoteRecord = {
      ...existing,
      status: (status || existing.status) as QuoteStatus,
      notes,
      updated_at: new Date().toISOString(),
    };
    await store.setJSON(`quotes/${refParam}`, updated);
    return jsonResponse({ ok: true, quote: updated });
  }

  if (method === "DELETE" && refParam) {
    const store = getQuotesStore();
    const existing = await store.getMetadata(`quotes/${refParam}`);
    if (existing === null) {
      return jsonResponse({ error: "Quote query not found" }, 404);
    }
    await store.delete(`quotes/${refParam}`);
    return jsonResponse({ ok: true });
  }

  return jsonResponse({ error: "Method not allowed" }, 405);
};

export const config: Config = {
  path: ["/api/quotes", "/api/quotes/:refId"],
  method: ["GET", "POST", "PATCH", "DELETE"],
};
