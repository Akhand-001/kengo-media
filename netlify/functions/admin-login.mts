import type { Config, Context } from "@netlify/functions";
import {
  constantTimeEquals,
  getAdminPassword,
  getNotifyChannels,
  isUsingDefaultPassword,
  jsonResponse,
  signSessionToken,
} from "../../lib/quotes-store.ts";

export default async (req: Request, context: Context) => {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const password = String(body.password || "");
  if (!constantTimeEquals(password, getAdminPassword())) {
    return jsonResponse({ error: "Incorrect admin passcode." }, 401);
  }

  const token = signSessionToken();
  const isHttps = req.url.startsWith("https://");
  context.cookies.set({
    name: "kengo_admin",
    value: token,
    httpOnly: true,
    sameSite: "Lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
    secure: isHttps,
  });

  return jsonResponse({
    authenticated: true,
    using_default_password: isUsingDefaultPassword(),
    notify_channels: getNotifyChannels(),
  });
};

export const config: Config = {
  path: "/api/admin/login",
  method: "POST",
};
