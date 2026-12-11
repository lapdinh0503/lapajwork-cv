"use client";

import { Check, Copy, X } from "lucide-react";
import { useState } from "react";
import type { CvContent } from "@/config/siteConfig";
import { BrandMark } from "@/components/brand-marks";
import { buttonQuiet, buttonSecondary, focusRing } from "@/components/ui";
import { visibleSocials } from "@/lib/socials";
import { useDialog } from "@/lib/use-dialog";

export function ContactDrawer({
  open,
  copy,
  onClose,
}: {
  open: boolean;
  copy: CvContent;
  onClose: () => void;
}) {
  const ref = useDialog(open, onClose);
  const [copied, setCopied] = useState(false);
  const channels = visibleSocials();
  const email = channels.find((channel) => channel.email)?.email ?? null;

  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const area = document.createElement("textarea");
      area.value = email;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 cursor-pointer bg-foreground/50 backdrop-blur-sm"
        aria-label={copy.contact.close}
        onClick={onClose}
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col border border-border bg-card shadow-xl md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(100%,28rem)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border p-6">
          <div>
            <h2 id="contact-title" className="text-2xl font-semibold tracking-tight">
              {copy.contact.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.contact.lead}</p>
          </div>
          <button type="button" className={`${buttonQuiet} min-w-11 px-3`} aria-label={copy.contact.close} onClick={onClose}>
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto p-6">
          {channels.length === 0 ? (
            <p className="text-sm leading-relaxed text-muted-foreground">{copy.contact.empty}</p>
          ) : (
            channels.map((channel) => (
              <a
                key={channel.key}
                href={channel.href}
                target={channel.email ? undefined : "_blank"}
                rel={channel.email ? undefined : "noopener noreferrer"}
                className={`flex min-h-14 items-center gap-4 border border-border px-4 py-3 transition-colors duration-200 hover:bg-muted ${focusRing}`}
              >
                <BrandMark name={channel.key} />
                <span className="flex-1 font-medium">{channel.label}</span>
                {channel.email ? null : (
                  <span className="sr-only">{copy.contact.newTab}</span>
                )}
              </a>
            ))
          )}
          {email ? (
            <button type="button" className={`${buttonSecondary} w-full`} onClick={copyEmail}>
              {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              {copied ? copy.contact.copied : copy.contact.copyEmail}
            </button>
          ) : null}
          <p className="sr-only" aria-live="polite">
            {copied ? copy.contact.copied : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
