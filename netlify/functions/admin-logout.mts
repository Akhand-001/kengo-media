import type { Config, Context } from "@netlify/functions";
import { jsonResponse } from "../../lib/quotes-store.ts";

export default async (_req: Request, context: Context) => {
  context.cookies.delete({ name: "kengo_admin", path: "/" });
  return jsonResponse({ authenticated: false });
};

export const config: Config = {
  path: "/api/admin/logout",
  method: "POST",
};
