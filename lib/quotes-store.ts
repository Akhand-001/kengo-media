import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";
import type { Context } from "@netlify/functions";

export type QuoteStatus = "new" | "contacted" | "proposal_sent" | "won" | "archived";

export interface QuoteRecord {
  ref_id: string;
  name: string;
  brand: string;
  email: string;
  phone: string;
  social_url: string;
  services: string[];
  budget: string;
  timeline: string;
  brief: string;
  source: string;
  status: QuoteStatus;
  notes: string;
  created_at: string;
  updated_at: string;
}

export const ALLOWED_STATUSES = new Set<string>([
  "new",
  "contacted",
  "proposal_sent",
  "won",
  "archived",
]);

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getQuotesStore() {
  const ctx = Netlify.env.get("CONTEXT") === "production" ? "prod" : "preview";
  return getStore({ name: `kengo-quotes-${ctx}`, consistency: "strong" });
}

export function getAdminPassword(): string {
  return Netlify.env.get("ADMIN_PASSWORD") || "kengo2026";
}

export function isUsingDefaultPassword(): boolean {
  return !Netlify.env.get("ADMIN_PASSWORD");
}

function getSecretKey(): string {
  const explicit = Netlify.env.get("SECRET_KEY");
  if (explicit) return explicit;
  const siteId = Netlify.env.get("SITE_ID") || "kengo-local";
  return crypto
    .createHash("sha256")
    .update(`kengo-secret:${getAdminPassword()}:${siteId}`)
    .digest("hex");
}

export function getNotifyChannels(): string[] {
  const channels: string[] = [];
  if ((Netlify.env.get("WEBHOOK_URL") || "").trim()) channels.push("Webhook");
  if (
    (Netlify.env.get("TELEGRAM_BOT_TOKEN") || "").trim() &&
    (Netlify.env.get("TELEGRAM_CHAT_ID") || "").trim()
  ) {
    channels.push("Telegram");
  }
  if (
    (Netlify.env.get("RESEND_API_KEY") || "").trim() &&
    (Netlify.env.get("NOTIFY_EMAIL") || "").trim()
  ) {
    channels.push("Email");
  }
  return channels;
}

export function signSessionToken(ttlSeconds = 60 * 60 * 24 * 7): string {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const nonce = crypto.randomBytes(8).toString("hex");
  const payload = `${exp}.${nonce}`;
  const sig = crypto
    .createHmac("sha256", getSecretKey())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number.parseInt(expStr, 10);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const payload = `${expStr}.${nonce}`;
  const expected = crypto
    .createHmac("sha256", getSecretKey())
    .update(payload)
    .digest("hex");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function isAuthenticated(context: Context): boolean {
  const token = context.cookies.get("kengo_admin");
  return verifySessionToken(token);
}

export function constantTimeEquals(a: string, b: string): boolean {
  const ba = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

export function jsonResponse(
  payload: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function generateUniqueRefId(): Promise<string> {
  const store = getQuotesStore();
  for (let i = 0; i < 15; i += 1) {
    const num = crypto.randomInt(1000, 10000);
    const refId = `KM-${num}`;
    const existing = await store.getMetadata(`quotes/${refId}`);
    if (existing === null) return refId;
  }
  return `KM-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function listAllQuotes(): Promise<QuoteRecord[]> {
  const store = getQuotesStore();
  const keys: string[] = [];
  for await (const page of store.list({ prefix: "quotes/", paginate: true })) {
    for (const blob of page.blobs) {
      keys.push(blob.key);
    }
  }
  const items = await Promise.all(
    keys.map((key) => store.get(key, { type: "json" }) as Promise<QuoteRecord | null>)
  );
  const quotes = items.filter((q): q is QuoteRecord => q !== null);
  quotes.sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
  return quotes;
}

export async function dispatchNotifications(quote: QuoteRecord): Promise<void> {
  const servicesStr = (quote.services || []).join(", ");
  const summaryText = [
    `New Kengo Quote Query (${quote.ref_id})`,
    `Brand: ${quote.brand}`,
    `Client: ${quote.name}`,
    `Email: ${quote.email}`,
    `Phone/WA: ${quote.phone}`,
    `Services: ${servicesStr}`,
    `Budget: ${quote.budget}`,
    `Timeline: ${quote.timeline || "N/A"}`,
    `Link: ${quote.social_url || "N/A"}`,
    `Brief: ${quote.brief || "N/A"}`,
  ].join("\n");

  const webhookUrl = (Netlify.env.get("WEBHOOK_URL") || "").trim();
  const tgToken = (Netlify.env.get("TELEGRAM_BOT_TOKEN") || "").trim();
  const tgChat = (Netlify.env.get("TELEGRAM_CHAT_ID") || "").trim();
  const resendKey = (Netlify.env.get("RESEND_API_KEY") || "").trim();
  const notifyEmail = (Netlify.env.get("NOTIFY_EMAIL") || "").trim();
  const fromEmail =
    (Netlify.env.get("FROM_EMAIL") || "").trim() || "Kengo Media <onboarding@resend.dev>";

  const tasks: Promise<unknown>[] = [];

  if (webhookUrl) {
    tasks.push(
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "quote_created", quote, text: summaryText }),
      }).catch((err) => console.error("[notify] webhook error:", err))
    );
  }

  if (tgToken && tgChat) {
    tasks.push(
      fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChat, text: summaryText }),
      }).catch((err) => console.error("[notify] telegram error:", err))
    );
  }

  if (resendKey && notifyEmail) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyEmail],
          subject: `[${quote.ref_id}] New Quote Query — ${quote.brand}`,
          text: summaryText,
        }),
      }).catch((err) => console.error("[notify] resend error:", err))
    );
  }

  await Promise.all(tasks);
}
