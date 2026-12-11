"use client";

import { ArrowUpRight, Printer } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig, type CvContent } from "@/config/siteConfig";
import { safeHttpUrl } from "@/lib/socials";
import { focusRing } from "@/components/ui";

export function CvView({ copy }: { copy: CvContent }) {
  return (
    <section id="cv" aria-labelledby="cv-title" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="reveal rounded-3xl border border-rose-200/80 bg-white/95 p-6 shadow-xl shadow-rose-950/[0.04] backdrop-blur-sm dark:border-rose-900/60 dark:bg-[#2e1722]/95 sm:p-10">
          <div className="flex flex-col gap-4 border-b border-rose-200/80 pb-8 dark:border-rose-900/60 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-600 dark:text-rose-400">
                {copy.cv.label}
              </p>
              <h2 id="cv-title" className="mt-2 text-4xl font-bold tracking-tight">
                {copy.hero.name}
              </h2>
              <p className="mt-1.5 text-lg font-medium text-rose-600 dark:text-rose-400">{copy.hero.role}</p>
            </div>
            <button
              type="button"
              className="no-print inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-rose-300 bg-rose-50/70 px-5 py-2 text-sm font-semibold text-rose-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-rose-500 hover:bg-rose-100 hover:shadow-sm dark:border-rose-700/80 dark:bg-rose-950/60 dark:text-rose-100 dark:hover:border-rose-500 dark:hover:bg-rose-900/70 dark:hover:text-rose-50"
              onClick={() => window.print()}
            >
              <Printer className="size-4 text-rose-600 dark:text-rose-400" aria-hidden="true" />
              {copy.cv.print}
            </button>
          </div>

          <CvBlock id="experience" index="01" title={copy.cv.experience}>
            <ol className="space-y-8">
              {copy.experience.map((item) => (
                <li key={`${item.org}-${item.period}`} className="grid gap-2 md:grid-cols-[12rem_1fr] md:gap-8">
                  <p className="text-sm font-medium text-muted-foreground">
                    <span className="inline-block rounded-md bg-rose-50 px-2.5 py-0.5 font-semibold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                      {item.period}
                    </span>
                    <span className="mt-2 block text-xs">{item.location}</span>
                  </p>
                  <div>
                    <h4 className="text-xl font-bold">{item.role}</h4>
                    <p className="mt-1 font-medium text-rose-600 dark:text-rose-400">{item.org}</p>
                    <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-muted-foreground">
                      {item.points.map((point) => (
                        <li key={point} className="border-l-2 border-rose-300 pl-4 dark:border-rose-800">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </CvBlock>

          <CvBlock id="projects" index="02" title={copy.cv.projects}>
            <ul className="grid gap-5 md:grid-cols-2">
              {copy.projects.map((project) => {
                const href = safeHttpUrl(project.href);
                const body = (
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-lg font-bold group-hover:text-rose-600 dark:group-hover:text-rose-400">
                          {project.name}
                        </h4>
                        {href ? (
                          <ArrowUpRight
                            className="size-4 shrink-0 text-rose-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        ) : null}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-rose-200 bg-rose-50/70 px-3 py-1 text-xs font-medium text-rose-800 dark:border-rose-800/80 dark:bg-rose-950/60 dark:text-rose-200"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
                return (
                  <li key={project.name}>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`rose-card group block h-full rounded-2xl border border-rose-200/80 bg-rose-50/25 p-5 dark:border-rose-900/60 dark:bg-[#231119]/60 ${focusRing}`}
                      >
                        {body}
                      </a>
                    ) : (
                      <article className="rose-card h-full rounded-2xl border border-rose-200/80 bg-rose-50/25 p-5 dark:border-rose-900/60 dark:bg-[#231119]/60">
                        {body}
                      </article>
                    )}
                  </li>
                );
              })}
            </ul>
          </CvBlock>

          <CvBlock id="skills" index="03" title={copy.cv.skills}>
            <ul className="grid gap-6 md:grid-cols-3">
              {copy.skills.map((group) => (
                <li
                  key={group.group}
                  className="rounded-2xl border border-rose-100 bg-rose-50/30 p-5 dark:border-rose-900/40 dark:bg-[#231119]/40"
                >
                  <h4 className="text-sm font-bold text-rose-700 dark:text-rose-300">{group.group}</h4>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-rose-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </CvBlock>

          <CvBlock id="education" index="04" title={copy.cv.education}>
            <ul className="space-y-6">
              {copy.education.map((item) => (
                <li key={`${item.school}-${item.period}`} className="grid gap-2 md:grid-cols-[12rem_1fr] md:gap-8">
                  <p className="text-sm font-medium text-muted-foreground">
                    <span className="inline-block rounded-md bg-rose-50 px-2.5 py-0.5 font-semibold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                      {item.period}
                    </span>
                  </p>
                  <div>
                    <h4 className="text-lg font-bold">{item.credential}</h4>
                    <p className="mt-1 font-medium text-rose-600 dark:text-rose-400">{item.school}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CvBlock>

          <p className="mt-10 text-sm font-medium text-rose-600/80 dark:text-rose-400/80">{siteConfig.siteUrl}</p>
        </div>
      </div>
    </section>
  );
}

function CvBlock({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-24 border-b border-rose-200/80 py-10 dark:border-rose-900/60"
    >
      <div className="mb-6 flex items-baseline gap-3">
        <span className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">{index}</span>
        <h3 id={`${id}-title`} className="text-2xl font-bold tracking-tight">
          {title}
        </h3>
      </div>
      {children}
    </section>
  );
}