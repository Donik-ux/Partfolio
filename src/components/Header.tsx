"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { LOCALES } from "@/lib/i18n";
import { GitHubIcon, TelegramIcon } from "./icons";

export default function Header() {
  const { locale, setLocale, t } = useLanguage();

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#stack", label: t.nav.stack },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink"
        >
          Дониёр<span className="text-signal">·</span>dev
        </a>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted sm:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 font-mono text-xs uppercase tracking-[0.05em] text-ink-muted">
            {LOCALES.map((code, i) => (
              <span key={code} className="flex items-center gap-1">
                {i > 0 && <span className="text-line">/</span>}
                <button
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-current={locale === code}
                  className={
                    locale === code
                      ? "text-ink"
                      : "transition-colors hover:text-ink"
                  }
                >
                  {code}
                </button>
              </span>
            ))}
          </div>
          <a
            href="https://github.com/Donik-ux"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-ink-muted transition-colors hover:text-ink"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          <a
            href="https://t.me/noo_neeme1"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            className="text-ink-muted transition-colors hover:text-ink"
          >
            <TelegramIcon className="size-[18px]" />
          </a>
        </div>
      </div>
    </header>
  );
}
