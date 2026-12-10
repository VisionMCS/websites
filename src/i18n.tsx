import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { DICT, CURRENCIES, formatPrice } from "./data/i18n";
import type { Lang, Currency, Dict } from "./data/i18n";

interface I18nValue {
  lang: Lang; setLang: (l: Lang) => void; t: Dict;
  cur: Currency; setCur: (c: Currency) => void; fmt: (usd: number) => string;
  wish: number[]; toggleWish: (i: number) => void; inWish: (i: number) => boolean;
}

const Ctx = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [cur, setCur] = useState<Currency>("USD");
  const [wish, setWish] = useState<number[]>([]);

  const toggleWish = useCallback((i: number) => setWish((w) => (w.includes(i) ? w.filter((x) => x !== i) : [...w, i])), []);
  const inWish = useCallback((i: number) => wish.includes(i), [wish]);
  const fmt = useCallback((usd: number) => formatPrice(usd, cur), [cur]);
  const t = DICT[lang];

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t, cur, setCur, fmt, wish, toggleWish, inWish }), [lang, t, cur, fmt, wish, toggleWish, inWish]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n(): I18nValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n must be used within I18nProvider");
  return v;
}

export { CURRENCIES };
