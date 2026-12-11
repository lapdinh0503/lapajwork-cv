"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { CvContent } from "@/config/siteConfig";

export function Hero({ copy, onContact }: { copy: CvContent; onContact: () => void }) {
  const index = [
    ["01", copy.cv.experience, "#experience"],
    ["02", copy.cv.projects, "#projects"],
    ["03", copy.cv.skills, "#skills"],
    ["04", copy.cv.education, "#education"],
  ] as const;

  return (
    <section
      id="trangchu"
      className="bg-tech-dots relative scroll-mt-20 overflow-hidden border-b border-rose-200/80 dark:border-rose-900/60"
    >
      <div className="grain-overlay" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-rose-300/20 blur-3xl dark:bg-rose-600/15"
        aria-hidden="true"
      />


      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
        <div className="reveal lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
            <span className="size-1.5 rounded-full bg-rose-600 dark:bg-rose-400" />
            {copy.hero.kicker}
          </p>
          <h1 className="mt-4 max-w-xl text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
            {copy.hero.name}
          </h1>
          <p className="mt-3 text-xl font-semibold text-rose-600 dark:text-rose-400">{copy.hero.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{copy.hero.summary}</p>

          <div className="mt-6 inline-flex min-h-10 items-center gap-2.5 rounded-full border border-rose-200 bg-rose-50/80 px-4 py-1.5 text-sm font-medium text-rose-900 dark:border-rose-800/80 dark:bg-rose-950/60 dark:text-rose-200">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            {copy.hero.status}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#cv" className="uiverse-rose">
              <div className="wrapper">
                <span>
                  {copy.hero.ctaCv}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
                <div className="circle circle-12" />
                <div className="circle circle-11" />
                <div className="circle circle-10" />
                <div className="circle circle-9" />
                <div className="circle circle-8" />
                <div className="circle circle-7" />
                <div className="circle circle-6" />
                <div className="circle circle-5" />
                <div className="circle circle-4" />
                <div className="circle circle-3" />
                <div className="circle circle-2" />
                <div className="circle circle-1" />
              </div>
            </a>

            <button
              type="button"
              onClick={onContact}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-rose-300 bg-white/90 px-6 py-2.5 text-sm font-semibold text-rose-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-500 hover:bg-rose-50 hover:shadow-md dark:border-rose-800 dark:bg-[#2e1722] dark:text-rose-100 dark:hover:border-rose-500 dark:hover:bg-rose-950/70"
            >
              {copy.hero.ctaContact}
            </button>
          </div>
        </div>

        <div className="reveal flex flex-col justify-center lg:col-span-5 lg:border-l lg:border-rose-200/80 lg:pl-10 dark:lg:border-rose-900/60">
          <ol className="space-y-3">
            {index.map(([number, label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="rose-card group flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-rose-200/80 bg-white/85 px-5 py-3.5 text-foreground backdrop-blur-sm dark:border-rose-900/60 dark:bg-[#2e1722]/85"
                >
                  <span className="font-mono text-xs font-semibold text-rose-600 dark:text-rose-400">{number}</span>
                  <span className="flex-1 text-base font-semibold transition-colors group-hover:text-rose-600 dark:group-hover:text-rose-400">
                    {label}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose-600 dark:group-hover:text-rose-400"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}