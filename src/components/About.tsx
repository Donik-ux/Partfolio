"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="mx-auto max-w-5xl border-t border-line px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
        {t.about.eyebrow}
      </p>
      <h2 className="mt-3 max-w-2xl font-display text-3xl leading-snug text-ink sm:text-4xl">
        {t.about.heading}
      </h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
        {t.about.intro}
      </p>

      <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {t.about.points.map((point, i) => (
          <div key={point.title} className="bg-paper p-6">
            <span className="font-mono text-xs text-ink-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-base font-medium text-ink">{point.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{point.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
