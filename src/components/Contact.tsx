"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { GitHubIcon, TelegramIcon } from "./icons";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="mx-auto max-w-5xl border-t border-line px-6 py-16">
      <div className="flex flex-col items-start gap-8 border border-line bg-surface p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            <span className="size-1.5 rounded-full bg-live" />
            {t.contact.status}
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink">
            {t.contact.heading}
          </h2>
          <p className="mt-2 max-w-sm text-ink-muted">{t.contact.body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <a
            href="https://t.me/noo_neeme1"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-signal"
          >
            <TelegramIcon className="size-4" />
            {t.contact.telegram}
          </a>
          <a
            href="https://github.com/Donik-ux"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-sm border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            <GitHubIcon className="size-4" />
            {t.contact.github}
          </a>
        </div>
      </div>
    </section>
  );
}
