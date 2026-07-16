"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="mx-auto max-w-5xl border-t border-line px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
        {t.experience.eyebrow}
      </p>
      <h2 className="mt-3 max-w-2xl font-display text-3xl leading-snug text-ink sm:text-4xl">
        {t.experience.heading}
      </h2>

      <div className="mt-10 divide-y divide-line border-y border-line">
        {t.experience.items.map((item) => (
          <div
            key={item.period}
            className="grid gap-2 py-6 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-signal">
              {item.period}
            </span>
            <div>
              <h3 className="text-base font-medium text-ink">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
