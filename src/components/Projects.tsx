"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { ExternalLinkIcon } from "./icons";

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="mx-auto max-w-5xl border-t border-line px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
        {t.projects.eyebrow}
      </p>

      <div className="mt-8 divide-y divide-line border-y border-line">
        {t.projects.featured.map((project) => (
          <a
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="group grid gap-3 py-8 sm:grid-cols-[120px_1fr] sm:gap-6"
          >
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-live">
              <span className="size-1.5 rounded-full bg-live" />
              {t.projects.liveLabel}
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-signal">
                  {project.title}
                </h3>
                <ExternalLinkIcon className="size-4 shrink-0 text-ink-muted transition-colors group-hover:text-signal" />
              </div>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-ink-muted">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
                {project.tags.length > 0 && <span>{project.tags.join(" · ")}</span>}
                <span className="text-signal">{project.linkLabel} →</span>
              </div>
            </div>
          </a>
        ))}
      </div>

    </section>
  );
}
