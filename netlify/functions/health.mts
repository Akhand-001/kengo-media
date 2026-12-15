import type { Config } from "@netlify/functions";
import { jsonResponse } from "../../lib/quotes-store.ts";

export default async () => {
  return jsonResponse({ ok: true, service: "kengo-media", platform: "netlify" });
};

export const config: Config = {
  path: "/api/health",
  method: "GET",
};
