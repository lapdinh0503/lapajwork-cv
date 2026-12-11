const CONTACT_PATTERN = /^[\p{L}\p{N}\s@._+\-()]{3,120}$/u;
const NAME_PATTERN = /^[\p{L}\p{N}\s.'’-]{1,80}$/u;

export function sanitizeText(value: string, max: number): string {
  return value
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/<\/?[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);
}

export function sanitizeLine(value: string, max: number): string {
  return sanitizeText(value, max).replace(/\s+/g, " ").trim();
}

export function isValidName(value: string): boolean {
  return NAME_PATTERN.test(value) && /[\p{L}\p{N}]/u.test(value);
}

export function isValidContact(value: string): boolean {
  return CONTACT_PATTERN.test(value) && /[\p{L}\p{N}]/u.test(value);
}
