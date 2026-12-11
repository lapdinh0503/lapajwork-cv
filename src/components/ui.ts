export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const control =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 px-4 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

export const buttonAccent = `${control} bg-accent text-on-accent hover:brightness-95 ${focusRing}`;

export const buttonSecondary = `${control} border-2 border-primary bg-transparent text-primary hover:bg-muted ${focusRing}`;

export const buttonQuiet = `${control} bg-transparent text-foreground hover:bg-muted ${focusRing}`;
