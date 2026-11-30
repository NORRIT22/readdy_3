"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  text: string;
  nativeLanguage: string;
  className?: string;
};

const languageNames: Record<string, string> = {
  ar: "العربية",
  en: "English",
  es: "Español",
};

const cacheKey = (word: string, language: string) =>
  `readdy-word-v1:fr:${language}:${word.toLocaleLowerCase()}`;

const pronounceWord = (word: string) => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  const voices = window.speechSynthesis.getVoices();
  const frenchVoices = voices.filter((voice) => voice.lang.toLowerCase().startsWith("fr"));
  const voice =
    frenchVoices.find((item) => /male|homme|daniel|thomas|henri|david|paul/i.test(item.name)) ??
    frenchVoices.find((item) => /fr-fr/i.test(item.lang)) ??
    frenchVoices[0];
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = "fr-FR";
  }
  utterance.rate = 0.88;
  utterance.pitch = 0.92;
  window.speechSynthesis.speak(utterance);
};

export const SmartText = ({ text, nativeLanguage, className }: Props) => {
  const tokens = useMemo(() => text.split(/(\s+)/u), [text]);
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!activeWord) return;
    let cancelled = false;
    const key = cacheKey(activeWord, nativeLanguage);
    const cached = typeof window !== "undefined" ? localStorage.getItem(key) : null;
    if (cached) {
      setTranslation(cached);
      setLoading(false);
      return;
    }

    setTranslation("");
    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const params = new URLSearchParams({ q: activeWord, langpair: `fr|${nativeLanguage}` });
        const response = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`);
        if (!response.ok) throw new Error("Translation unavailable");
        const data = await response.json();
        const result = String(data?.responseData?.translatedText ?? "").trim();
        if (!cancelled && result && data?.responseStatus === 200) {
          setTranslation(result);
          localStorage.setItem(key, result);
        } else if (!cancelled) {
          setTranslation("لا تتوفر ترجمة لهذه الكلمة الآن");
        }
      } catch {
        if (!cancelled) setTranslation("تعذّر جلب الترجمة");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 160);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [activeWord, nativeLanguage]);

  return (
    <span className={className}>
      {tokens.map((token, index) => {
        if (!/[\p{L}\p{M}]/u.test(token)) return <span key={index}>{token}</span>;
        const cleanWord = token.replace(/^[^\p{L}\p{M}]+|[^\p{L}\p{M}'’-]+$/gu, "");
        if (!cleanWord) return <span key={index}>{token}</span>;
        const isActive = activeWord === cleanWord;
        return (
          <span
            key={index}
            className="readdy-smart-word"
            onMouseEnter={() => {
              setActiveWord(cleanWord);
              pronounceWord(cleanWord);
            }}
            onMouseLeave={() => setActiveWord((current) => current === cleanWord ? null : current)}
            onFocus={() => {
              setActiveWord(cleanWord);
              pronounceWord(cleanWord);
            }}
            onBlur={() => setActiveWord((current) => current === cleanWord ? null : current)}
            tabIndex={0}
            aria-label={`${cleanWord}. مرّر المؤشر لعرض الترجمة والاستماع للنطق`}
          >
            {token}
            {isActive && (
              <span className="readdy-word-popover" role="tooltip" dir={nativeLanguage === "ar" ? "rtl" : "ltr"}>
                <span className="readdy-word-translation">
                  {loading ? "…" : translation || (nativeLanguage === "ar" ? "جارٍ التحميل…" : "Loading…")}
                </span>
                <span className="readdy-word-language">{languageNames[nativeLanguage] ?? nativeLanguage}</span>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
};
