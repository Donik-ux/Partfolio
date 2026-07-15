"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="stack" className="mx-auto max-w-5xl border-t border-line px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
        {t.skills.eyebrow}
      </p>

      <div className="mt-8 divide-y divide-line border-y border-line">
        {t.skills.groups.map((group) => (
          <div
            key={group.role}
            className="grid gap-3 py-5 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
              {group.role}
            </span>
            <p className="text-[15px] leading-relaxed text-ink">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
