"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-line py-8">
      <div className="mx-auto max-w-5xl px-6 font-mono text-xs uppercase tracking-[0.08em] text-ink-muted">
        © {new Date().getFullYear()} {t.footer}
      </div>
    </footer>
  );
}
