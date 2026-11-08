"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Stats() {
  const { t } = useLanguage();
  const values = [String(t.projects.featured.length), "3", "2023"];

  return (
    <section aria-label="Stats" className="mx-auto max-w-5xl border-t border-line px-6 py-10">
      <dl className="grid grid-cols-3 gap-6">
        {values.map((value, i) => (
          <div key={i}>
            <dt className="font-display text-4xl text-ink sm:text-5xl">{value}</dt>
            <dd className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-ink-muted sm:text-xs">
              {t.stats[i]}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
