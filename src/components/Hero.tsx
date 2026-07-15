"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { GitHubIcon, TelegramIcon } from "./icons";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="mx-auto grid max-w-5xl gap-14 px-6 pb-20 pt-16 sm:pt-24 lg:grid-cols-[1fr_248px] lg:items-start lg:gap-20"
    >
      <div className="reveal max-w-xl">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal">
          {t.hero.eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
          {t.hero.headline}
        </h1>
        <p className="mt-6 text-base leading-relaxed text-ink-muted">
          {t.hero.body}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="rounded-sm bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-signal"
          >
            {t.hero.ctaProjects}
          </a>
          <a
            href="https://t.me/noo_neeme1"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-sm border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            <TelegramIcon className="size-4" />
            {t.hero.ctaTelegram}
          </a>
          <a
            href="https://github.com/Donik-ux"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-sm border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            <GitHubIcon className="size-4" />
            {t.hero.ctaGithub}
          </a>
        </div>
      </div>

      <div className="reveal mx-auto w-full max-w-[220px] border border-line bg-surface p-3 shadow-[0_1px_2px_rgba(20,23,26,0.04)] lg:mx-0">
        <div className="relative aspect-square w-full overflow-hidden bg-paper">
          <Image
            src="/avatar.jpg"
            alt="Дониёр"
            fill
            sizes="220px"
            className="object-cover grayscale"
            priority
          />
        </div>
        <div className="mt-3 border-t border-line pt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.08em] text-ink-muted">
          <p>{t.plate.name}</p>
          <p>{t.plate.location}</p>
          <p className="mt-2 flex items-center gap-1.5 text-ink">
            <span className="size-1.5 rounded-full bg-live" />
            {t.plate.status}
          </p>
        </div>
      </div>
    </section>
  );
}
