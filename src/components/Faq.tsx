"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="mx-auto max-w-5xl border-t border-line px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
        {t.faq.eyebrow}
      </p>
      <h2 className="mt-3 max-w-2xl font-display text-3xl leading-snug text-ink sm:text-4xl">
        {t.faq.heading}
      </h2>

      <div className="mt-10 divide-y divide-line border-y border-line">
        {t.faq.items.map((item) => (
          <div key={item.q} className="grid gap-2 py-6 sm:grid-cols-[1fr_1.3fr] sm:gap-10">
            <h3 className="text-base font-medium text-ink">{item.q}</h3>
            <p className="text-sm leading-relaxed text-ink-muted">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
