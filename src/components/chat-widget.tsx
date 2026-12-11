"use client";

import { MessageSquare, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { CvContent } from "@/config/siteConfig";
import { buttonAccent, buttonQuiet, focusRing } from "@/components/ui";
import { type ChatIdentity, submitChat } from "@/lib/chat";
import { CHAT_COOLDOWN_MS, cooldownRemaining, startCooldown } from "@/lib/preferences";
import { isValidContact, isValidName, sanitizeLine, sanitizeText } from "@/lib/sanitize";
import { useDialog } from "@/lib/use-dialog";

const MESSAGE_MAX = 500;

type FieldError = { id: string; message: string };
type Notice = "sent" | "unavailable" | "failed" | "cooldown" | null;

export function ChatWidget({
  open,
  copy,
  identity = null,
  onOpen,
  onClose,
}: {
  open: boolean;
  copy: CvContent["chat"];
  identity?: ChatIdentity | null;
  onOpen: () => void;
  onClose: () => void;
}) {
  const ref = useDialog(open, onClose);
  const summaryId = useId();
  const locked = identity?.kind === "oauth";
  const [name, setName] = useState(identity?.name ?? "");
  const [contact, setContact] = useState(identity?.contact ?? "");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [notice, setNotice] = useState<Notice>(null);
  const [sending, setSending] = useState(false);
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const tick = () => setRemaining(cooldownRemaining());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const seconds = Math.ceil(remaining / 1000);
  const cooling = remaining > 0;

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || cooling) return;

    const cleanName = sanitizeLine(locked ? identity.name : name, 80);
    const cleanContact = sanitizeLine(locked ? identity.contact : contact, 120);
    const body = sanitizeText(message, MESSAGE_MAX);
    const nextErrors: FieldError[] = [];
    if (!isValidName(cleanName)) nextErrors.push({ id: "chat-name", message: copy.required });
    if (!cleanContact) nextErrors.push({ id: "chat-contact", message: copy.required });
    else if (!isValidContact(cleanContact)) nextErrors.push({ id: "chat-contact", message: copy.invalid });
    if (!body) nextErrors.push({ id: "chat-message", message: copy.required });
    setErrors(nextErrors);
    if (nextErrors.length > 0) {
      setNotice(null);
      return;
    }

    if (company.trim()) {
      startCooldown();
      setRemaining(CHAT_COOLDOWN_MS);
      setNotice("sent");
      setMessage("");
      return;
    }

    setSending(true);
    setNotice(null);
    try {
      const payload = await submitChat({
        identity: locked
          ? identity
          : { kind: "guest", name: cleanName, contact: cleanContact },
        body,
        company,
      });
      if (!payload.ok) {
        if (payload.error === "cooldown") {
          startCooldown();
          setRemaining(CHAT_COOLDOWN_MS);
          setNotice("cooldown");
        } else {
          setNotice("failed");
        }
        return;
      }
      startCooldown();
      setRemaining(CHAT_COOLDOWN_MS);
      setMessage("");
      setNotice(payload.delivery === "stored" ? "sent" : "unavailable");
    } catch {
      setNotice("failed");
    } finally {
      setSending(false);
    }
  }

  const noticeText =
    notice === "sent"
      ? copy.sent
      : notice === "unavailable"
        ? copy.unavailable
        : notice === "failed"
          ? copy.failed
          : notice === "cooldown" || cooling
            ? copy.cooldown.replace("{seconds}", String(seconds))
            : "";

  return (
    <div className="no-print">
      {open ? (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            className="absolute inset-0 cursor-pointer bg-foreground/40 backdrop-blur-[2px]"
            aria-label={copy.close}
            onClick={onClose}
          />
          <div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="chat-title"
            className="absolute inset-x-4 bottom-4 flex max-h-[min(85dvh,40rem)] flex-col border border-border bg-card shadow-xl sm:left-auto sm:right-4 sm:w-[24rem]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <h2 id="chat-title" className="text-lg font-semibold">
                {copy.title}
              </h2>
              <button type="button" className={`${buttonQuiet} min-w-11 px-3`} aria-label={copy.close} onClick={onClose}>
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <form className="space-y-4 overflow-y-auto p-4" onSubmit={onSubmit} noValidate>
              {errors.length > 0 ? (
                <div id={summaryId} role="alert" tabIndex={-1} className={`border border-destructive px-3 py-2 text-sm text-destructive ${focusRing}`}>
                  <p className="font-semibold">{copy.summary}</p>
                  <ul className="mt-1 space-y-1">
                    {errors.map((error) => (
                      <li key={error.id}>
                        <a href={`#${error.id}`} className="underline">
                          {error.message}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <Field
                id="chat-name"
                label={copy.name}
                value={locked ? identity.name : name}
                readOnly={locked}
                autoComplete="name"
                error={errors.some((error) => error.id === "chat-name")}
                describedBy={errors.some((error) => error.id === "chat-name") ? summaryId : undefined}
                onChange={setName}
              />
              <Field
                id="chat-contact"
                label={copy.contact}
                value={locked ? identity.contact : contact}
                readOnly={locked}
                autoComplete="email"
                error={errors.some((error) => error.id === "chat-contact")}
                describedBy={errors.some((error) => error.id === "chat-contact") ? summaryId : undefined}
                onChange={setContact}
              />
              <div className="space-y-2">
                <label htmlFor="chat-message" className="text-sm font-medium">
                  {copy.message}
                </label>
                <textarea
                  id="chat-message"
                  value={message}
                  maxLength={MESSAGE_MAX}
                  rows={5}
                  required
                  aria-invalid={errors.some((error) => error.id === "chat-message") || undefined}
                  aria-describedby="chat-count"
                  className={`w-full resize-y border border-border bg-background px-3 py-3 text-base text-foreground transition-colors duration-200 focus:border-primary ${focusRing}`}
                  onChange={(event) => setMessage(event.target.value)}
                />
                <p id="chat-count" className="text-right text-xs text-muted-foreground">
                  {message.length}/{MESSAGE_MAX}
                </p>
              </div>
              <div data-honeypot="" className="hp">
                <label htmlFor="chat-company">Company</label>
                <input
                  id="chat-company"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                />
              </div>
              {noticeText ? (
                <p role="status" className="text-sm text-foreground">
                  {noticeText}
                </p>
              ) : null}
              <button type="submit" className={`${buttonAccent} w-full`} disabled={sending || cooling}>
                {sending ? copy.sending : copy.send}
              </button>
            </form>
          </div>
        </div>
      ) : null}
      <button
        type="button"
        className={`fixed bottom-4 right-4 z-40 mb-[env(safe-area-inset-bottom)] size-14 cursor-pointer bg-primary text-on-primary shadow-md transition-colors duration-200 hover:brightness-110 ${focusRing}`}
        aria-label={copy.open}
        aria-expanded={open}
        onClick={onOpen}
      >
        <MessageSquare className="mx-auto size-5" aria-hidden="true" />
      </button>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  readOnly,
  autoComplete,
  error,
  describedBy,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  readOnly: boolean;
  autoComplete: string;
  error: boolean;
  describedBy?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        value={value}
        readOnly={readOnly}
        autoComplete={autoComplete}
        maxLength={id === "chat-name" ? 80 : 120}
        required
        aria-invalid={error || undefined}
        aria-describedby={describedBy}
        className={`min-h-11 w-full border border-border bg-background px-3 text-base text-foreground transition-colors duration-200 focus:border-primary read-only:bg-muted ${focusRing}`}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
