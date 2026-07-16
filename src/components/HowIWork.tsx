"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function HowIWork() {
  const { t } = useLanguage();

  return (
    <section id="process" className="mx-auto max-w-5xl border-t border-line px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
        {t.process.eyebrow}
      </p>
      <h2 className="mt-3 max-w-2xl font-display text-3xl leading-snug text-ink sm:text-4xl">
        {t.process.heading}
      </h2>

      <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, i) => (
          <div key={step.title} className="bg-paper p-6">
            <span className="font-mono text-xs text-signal">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-base font-medium text-ink">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
