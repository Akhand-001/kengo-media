import type { Config, Context } from "@netlify/functions";
import { isAuthenticated, jsonResponse, listAllQuotes } from "../../lib/quotes-store.ts";

function csvCell(val: string): string {
  const s = String(val ?? "");
  return `"${s.replace(/"/g, '""')}"`;
}

export default async (_req: Request, context: Context) => {
  if (!isAuthenticated(context)) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  const quotes = await listAllQuotes();
  const header = [
    "Ref ID",
    "Status",
    "Brand",
    "Client Name",
    "Email",
    "WhatsApp / Phone",
    "Instagram / Website",
    "Services",
    "Budget",
    "Timeline",
    "Project Brief",
    "Internal Notes",
    "Source",
    "Created At",
  ];

  const rows = [
    header.map(csvCell).join(","),
    ...quotes.map((d) =>
      [
        d.ref_id,
        d.status,
        d.brand,
        d.name,
        d.email,
        d.phone,
        d.social_url,
        (d.services || []).join(", "),
        d.budget,
        d.timeline,
        d.brief,
        d.notes,
        d.source,
        d.created_at,
      ]
        .map(csvCell)
        .join(",")
    ),
  ];

  const csvBody = "\uFEFF" + rows.join("\r\n");
  return new Response(csvBody, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="kengo-quote-queries.csv"',
      "Cache-Control": "no-store",
    },
  });
};

export const config: Config = {
  path: "/api/quotes/export.csv",
  method: "GET",
};
