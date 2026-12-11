"use client";

import { useCallback, useEffect, useState } from "react";
import { siteConfig, type Locale } from "@/config/siteConfig";
import { ChatWidget } from "@/components/chat-widget";
import { ContactDrawer } from "@/components/contact-drawer";
import { CvView } from "@/components/cv-view";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { detectLocale, LOCALE_KEY, readStoredLocale, THEME_KEY } from "@/lib/preferences";

type Theme = "light" | "dark";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
}

export function Portfolio() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [section, setSection] = useState<"trangchu" | "cv">("trangchu");
  const copy = siteConfig.cvData[locale];
  const overlay = contactOpen || chatOpen;

  const closeContact = useCallback(() => setContactOpen(false), []);
  const closeChat = useCallback(() => setChatOpen(false), []);

  useEffect(() => {
    const saved = readStoredLocale();
    setLocale(saved ?? detectLocale());

    const readTheme = (): Theme => {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === "light" || stored === "dark") return stored;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    };

    const syncTheme = () => {
      const next = readTheme();
      setTheme(next);
      applyTheme(next);
    };

    syncTheme();
    setMounted(true);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!localStorage.getItem(THEME_KEY)) syncTheme();
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", copy.metaDescription);
  }, [locale, copy.metaTitle, copy.metaDescription]);

  useEffect(() => {
    const nodes = ["trangchu", "cv"]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id === "trangchu" || visible?.target.id === "cv") {
          setSection(visible.target.id);
        }
      },
      { rootMargin: "-30% 0px -40% 0px", threshold: [0.15, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = overlay ? "hidden" : previous;
    return () => {
      document.body.style.overflow = previous;
    };
  }, [overlay]);

  function chooseLocale(next: Locale) {
    localStorage.setItem(LOCALE_KEY, next);
    setLocale(next);
    setMenuOpen(false);
  }

  function toggleTheme() {
    const current = document.documentElement.classList.contains("dark") ? "dark" : "light";
    const next: Theme = current === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    setTheme(next);
    applyTheme(next);
  }

  function openContact() {
    setChatOpen(false);
    setMenuOpen(false);
    setContactOpen(true);
  }

  return (
    <>
      <Navbar
        copy={copy}
        locale={locale}
        theme={theme}
        mounted={mounted}
        menuOpen={menuOpen}
        section={section}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        onCloseMenu={() => setMenuOpen(false)}
        onLocale={chooseLocale}
        onToggleTheme={toggleTheme}
        onContact={openContact}
      />
      <main id="content" inert={overlay ? true : undefined}>
        <Hero copy={copy} onContact={openContact} />
        <CvView copy={copy} />
      </main>
      <ContactDrawer open={contactOpen} copy={copy} onClose={closeContact} />
      <ChatWidget
        open={chatOpen}
        copy={copy.chat}
        identity={null}
        onOpen={() => {
          setContactOpen(false);
          setChatOpen(true);
        }}
        onClose={closeChat}
      />
    </>
  );
}