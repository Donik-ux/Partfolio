"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { LOCALES } from "@/lib/i18n";
import { TelegramIcon } from "./icons";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { locale, setLocale, t } = useLanguage();

  const [active, setActive] = useState("");

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#stack", label: t.nav.stack },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const ids = ["about", "experience", "stack", "projects", "contact"];
    const onScroll = () => {
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
              aria-current={active === link.href.slice(1) ? "location" : undefined}
              className={`transition-colors hover:text-ink ${
                active === link.href.slice(1) ? "text-ink" : ""
              }`}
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
          <ThemeToggle />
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
      <nav className="flex gap-6 overflow-x-auto border-t border-line px-6 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted sm:hidden">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`shrink-0 transition-colors hover:text-ink ${
              active === link.href.slice(1) ? "text-ink" : ""
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
