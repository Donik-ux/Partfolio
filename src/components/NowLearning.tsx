"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function NowLearning() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-5xl border-t border-line px-6 py-10">
      <div className="flex flex-col gap-3 border border-line bg-surface p-6 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-signal">
          <span className="size-1.5 rounded-full bg-signal" />
          {t.now.eyebrow}
        </div>
        <div>
          <h3 className="text-base font-medium text-ink">{t.now.heading}</h3>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-muted">{t.now.body}</p>
        </div>
      </div>
    </section>
  );
}
