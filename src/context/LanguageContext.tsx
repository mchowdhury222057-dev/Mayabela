"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { DEFAULT_LANG, LANG_STORAGE_KEY, dictionaries, type Dictionary } from "@/data/translations";
import { createLocalStore } from "@/lib/storage";
import type { Lang, LocalizedString } from "@/types";

interface LanguageContextValue {
  lang: Lang;
  t: Dictionary;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** Pick the active language from a bilingual value. */
  l: (value: LocalizedString) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const langStore = createLocalStore(LANG_STORAGE_KEY);

const parseLang = (raw: string | null): Lang => (raw === "en" || raw === "bn" ? raw : DEFAULT_LANG);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(
    langStore.subscribe,
    langStore.getSnapshot,
    langStore.getServerSnapshot,
  );
  const lang = parseLang(raw);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => langStore.write(next), []);
  const toggleLang = useCallback(
    () => langStore.write(parseLang(langStore.read()) === "bn" ? "en" : "bn"),
    [],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: dictionaries[lang],
      setLang,
      toggleLang,
      l: (v) => v[lang],
    }),
    [lang, setLang, toggleLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
