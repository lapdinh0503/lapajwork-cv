export type GuestIdentity = {
  kind: "guest";
  name: string;
  contact: string;
};

export type OAuthIdentity = {
  kind: "oauth";
  provider: "google";
  userId: string;
  name: string;
  contact: string;
};

export type ChatIdentity = GuestIdentity | OAuthIdentity;

export type ChatSubmission = {
  identity: ChatIdentity;
  body: string;
  company: string;
};

export type ChatDelivery = "stored" | "unavailable";

export type ChatResponse =
  | { ok: true; delivery: ChatDelivery }
  | { ok: false; error: "invalid" | "cooldown"; retryAfter?: number };

export async function submitChat(submission: ChatSubmission): Promise<ChatResponse> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(submission),
  });

  const payload = (await response.json()) as ChatResponse;
  return payload;
}
