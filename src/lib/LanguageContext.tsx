"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { Locale, LOCALES, LOCALE_NAMES, Dictionary, dictionaries } from "./i18n";

const STORAGE_KEY = "portfolio-locale";
const LOCALE_EVENT = "portfolio-locale-change";

function isLocale(value: string | null): value is Locale {
  return value !== null && (LOCALES as string[]).includes(value);
}

function getSnapshot(): Locale | null {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return isLocale(stored) ? stored : null;
}

function getServerSnapshot(): Locale | null {
  return null;
}

function subscribe(callback: () => void) {
  window.addEventListener(LOCALE_EVENT, callback);
  return () => window.removeEventListener(LOCALE_EVENT, callback);
}

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const locale: Locale = stored ?? "ru";
  const showChooser = stored === null;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  function setLocale(next: Locale) {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t: dictionaries[locale] }}>
      {children}
      {showChooser && <LanguageChooser onChoose={setLocale} />}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}

function LanguageChooser({ onChoose }: { onChoose: (locale: Locale) => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-paper px-6">
      <div className="w-full max-w-xs border border-line bg-surface p-8 text-center shadow-[0_1px_2px_rgba(20,23,26,0.04)]">
        <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-ink-muted">
          Выберите язык
          <br />
          Tilni tanlang
          <br />
          Choose language
        </p>
        <div className="mt-6 flex flex-col gap-2">
          {LOCALES.map((locale) => (
            <button
              key={locale}
              type="button"
              onClick={() => onChoose(locale)}
              className="flex items-center justify-between border border-line px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <span>{LOCALE_NAMES[locale]}</span>
              <span className="font-mono text-xs uppercase text-ink-muted">{locale}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
