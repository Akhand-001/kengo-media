import type { Config } from "@netlify/functions";
import { getQuotesStore, jsonResponse, type QuoteRecord } from "../../lib/quotes-store.ts";

export default async (req: Request) => {
  const url = new URL(req.url);
  const ref = (url.searchParams.get("ref") || "").trim().toUpperCase();
  if (!ref) {
    return jsonResponse({ error: "Please enter a Reference ID." }, 400);
  }

  const store = getQuotesStore();
  const quote = (await store.get(`quotes/${ref}`, { type: "json" })) as QuoteRecord | null;
  if (!quote) {
    return jsonResponse({ error: `No quote found for ${ref}.` }, 404);
  }

  return jsonResponse({
    ref_id: quote.ref_id,
    brand: quote.brand,
    status: quote.status,
    created_at: quote.created_at,
  });
};

export const config: Config = {
  path: "/api/quotes/track",
  method: "GET",
};
