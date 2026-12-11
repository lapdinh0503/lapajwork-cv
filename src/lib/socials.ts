import { siteConfig, type SocialKey } from "@/config/siteConfig";

export type VisibleSocial = {
  key: SocialKey;
  label: string;
  href: string;
  email: string | null;
};

const LABELS: Record<SocialKey, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
  gmail: "Gmail",
  linkedin: "LinkedIn",
  github: "GitHub",
};

function emailFrom(value: string): string | null {
  const mailto = value.match(/^mailto:([^?\s]+)$/i);
  if (mailto) return mailto[1];
  if (value.includes("@") && !value.includes(" ") && !value.includes("/")) return value;
  return null;
}

export function safeHttpUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch {
    return null;
  }
  return null;
}

export function visibleSocials(): VisibleSocial[] {
  return (Object.keys(siteConfig.socials) as SocialKey[]).flatMap((key) => {
    const value = siteConfig.socials[key].trim();
    if (!value) return [];
    const email = emailFrom(value);
    const href = email ? `mailto:${email}` : safeHttpUrl(value);
    if (!href) return [];
    return [{ key, label: LABELS[key], href, email }];
  });
}
