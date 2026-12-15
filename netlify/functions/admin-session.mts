import type { Config, Context } from "@netlify/functions";
import {
  getNotifyChannels,
  isAuthenticated,
  isUsingDefaultPassword,
  jsonResponse,
} from "../../lib/quotes-store.ts";

export default async (_req: Request, context: Context) => {
  return jsonResponse({
    authenticated: isAuthenticated(context),
    using_default_password: isUsingDefaultPassword(),
    notify_channels: getNotifyChannels(),
  });
};

export const config: Config = {
  path: "/api/admin/session",
  method: "GET",
};
