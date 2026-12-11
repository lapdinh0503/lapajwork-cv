import { createClient } from "@supabase/supabase-js";
import type { ChatIdentity, GuestIdentity } from "@/lib/chat";
import { isValidContact, isValidName, sanitizeLine, sanitizeText } from "@/lib/sanitize";

const COOLDOWN_MS = 30_000;
const recent = new Map<string, number>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function guestFrom(value: unknown): GuestIdentity | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  if (record.kind !== "guest") return null;
  const name = sanitizeLine(typeof record.name === "string" ? record.name : "", 80);
  const contact = sanitizeLine(typeof record.contact === "string" ? record.contact : "", 120);
  if (!isValidName(name) || !isValidContact(contact)) return null;
  return { kind: "guest", name, contact };
}

function identityFrom(value: unknown): ChatIdentity | null {
  return guestFrom(value);
}

async function deliver(identity: GuestIdentity, body: string): Promise<"stored" | "unavailable"> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return "unavailable";
  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await supabase.from("work_messages").insert({
      name: identity.name,
      contact: identity.contact,
      body,
      identity_kind: identity.kind,
    });
    return error ? "unavailable" : "stored";
  } catch {
    return "unavailable";
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return Response.json({ ok: false, error: "invalid" }, { status: 403 });
      }
    } catch {
      return Response.json({ ok: false, error: "invalid" }, { status: 403 });
    }
  }

  const key = clientKey(request);
  const now = Date.now();
  const last = recent.get(key) ?? 0;
  if (now - last < COOLDOWN_MS) {
    return Response.json(
      { ok: false, error: "cooldown", retryAfter: Math.ceil((COOLDOWN_MS - (now - last)) / 1000) },
      { status: 429, headers: { "Cache-Control": "no-store" } },
    );
  }

  const raw = await request.text();
  if (raw.length > 4096) {
    return Response.json({ ok: false, error: "invalid" }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const record = payload as Record<string, unknown>;
  if (typeof record.company === "string" && record.company.trim()) {
    recent.set(key, now);
    return Response.json({ ok: true, delivery: "stored" }, { headers: { "Cache-Control": "no-store" } });
  }

  const identity = identityFrom(record.identity);
  const body = sanitizeText(typeof record.body === "string" ? record.body : "", 500);
  if (!identity || identity.kind !== "guest" || !body) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  recent.set(key, now);
  if (recent.size > 1000) recent.clear();
  const delivery = await deliver(identity, body);
  return Response.json({ ok: true, delivery }, { headers: { "Cache-Control": "no-store" } });
}
