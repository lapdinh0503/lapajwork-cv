"use client";

import { Check, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { locales, type CvContent, type Locale } from "@/config/siteConfig";
import { buttonQuiet, focusRing } from "@/components/ui";

const LOCALE_LABEL: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  fr: "Français",
  ja: "日本語",
  ko: "한국어",
  zh: "中文",
};

type NavbarProps = {
  copy: CvContent;
  locale: Locale;
  theme: "light" | "dark";
  mounted: boolean;
  menuOpen: boolean;
  section: "trangchu" | "cv";
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onLocale: (locale: Locale) => void;
  onToggleTheme: () => void;
  onContact: () => void;
};

export function Navbar({
  copy,
  locale,
  theme,
  mounted,
  menuOpen,
  section,
  onToggleMenu,
  onCloseMenu,
  onLocale,
  onToggleTheme,
  onContact,
}: NavbarProps) {
  const [languageOpen, setLanguageOpen] = useState(false);
  const languageRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!languageOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!languageRef.current?.contains(event.target as Node)) setLanguageOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLanguageOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [languageOpen]);

  const links = [
    { href: "#trangchu", label: copy.nav.home, current: section === "trangchu" },
    { href: "#cv", label: copy.nav.cv, current: section === "cv" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-rose-200/80 bg-white/80 backdrop-blur-md dark:border-rose-900/60 dark:bg-[#231119]/85">
      <a
        href="#content"
        className={`sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-card focus:px-4 focus:py-2 ${focusRing}`}
      >
        {copy.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:px-6 lg:px-8">
        <a
          href="#trangchu"
          aria-label="lapaj — Home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            onCloseMenu();
          }}
          className={`group flex min-h-11 items-center transition-transform duration-200 hover:scale-105 ${focusRing}`}
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-rose-200/80 bg-rose-50/90 p-1 shadow-xs transition-colors group-hover:bg-rose-100 dark:border-rose-800/80 dark:bg-rose-100/95 dark:group-hover:bg-white">
            <img
              src="/logo.png"
              alt="lapaj logo"
              width={36}
              height={36}
              className="size-9 object-contain"
            />
          </span>
        </a>

        <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label={copy.nav.home}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.current ? "true" : undefined}
              className={`${buttonQuiet} border-b-2 border-transparent px-3 transition-colors hover:text-rose-600 aria-[current=true]:border-rose-600 aria-[current=true]:text-rose-600 dark:hover:text-rose-400 dark:aria-[current=true]:border-rose-400 dark:aria-[current=true]:text-rose-400`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className={`${buttonQuiet} transition-colors hover:text-rose-600 dark:hover:text-rose-400`}
            onClick={onContact}
          >
            {copy.nav.contact}
          </button>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <div className="relative" ref={languageRef}>
            <button
              type="button"
              className={`${buttonQuiet} min-w-11 rounded-full px-3 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/60 dark:hover:text-rose-300`}
              aria-label={copy.nav.language}
              aria-haspopup="listbox"
              aria-expanded={languageOpen}
              aria-controls={listId}
              onClick={() => setLanguageOpen((open) => !open)}
            >
              {locale.toUpperCase()}
            </button>
            {languageOpen ? (
              <ul
                id={listId}
                role="listbox"
                aria-label={copy.nav.language}
                className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-rose-200 bg-white p-1.5 shadow-xl dark:border-rose-900 dark:bg-[#2e1722]"
              >
                {locales.map((code) => {
                  const selected = code === locale;
                  return (
                    <li key={code} role="presentation">
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className={`${buttonQuiet} w-full justify-between rounded-lg px-3 font-medium hover:bg-rose-50 dark:hover:bg-rose-950/50`}
                        onClick={() => {
                          onLocale(code);
                          setLanguageOpen(false);
                        }}
                      >
                        <span>
                          {code.toUpperCase()}
                          <span className="ml-2 font-normal text-muted-foreground">{LOCALE_LABEL[code]}</span>
                        </span>
                        {selected ? <Check className="size-4 text-rose-600" aria-hidden="true" /> : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
          {mounted ? (
            <button
              type="button"
              className={`${buttonQuiet} min-w-11 rounded-full px-3 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/60 dark:hover:text-rose-300`}
              aria-label={theme === "dark" ? copy.theme.toLight : copy.theme.toDark}
              onClick={onToggleTheme}
            >
              {theme === "dark" ? (
                <Sun className="size-5 text-rose-300" aria-hidden="true" />
              ) : (
                <Moon className="size-5 text-rose-600" aria-hidden="true" />
              )}
            </button>
          ) : (
            <span className="inline-flex size-11" aria-hidden="true" />
          )}
          <button
            type="button"
            className={`${buttonQuiet} min-w-11 rounded-full px-3 md:hidden`}
            aria-label={copy.nav.menu}
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          className="border-t border-rose-200/80 bg-white/95 px-4 py-2 backdrop-blur-md dark:border-rose-900/60 dark:bg-[#231119]/95 md:hidden"
          aria-label={copy.nav.menu}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${buttonQuiet} w-full justify-start`}
              onClick={onCloseMenu}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className={`${buttonQuiet} w-full justify-start`}
            onClick={onContact}
          >
            {copy.nav.contact}
          </button>
        </nav>
      ) : null}
    </header>
  );
}