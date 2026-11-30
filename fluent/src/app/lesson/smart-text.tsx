"use client";

import { useMemo, useState } from "react";
import { lookupOfflineTranslation } from "./offline-dictionary";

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

const pronounceWord = (word: string) => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(word);
  const voices = window.speechSynthesis.getVoices();
  const frenchVoices = voices.filter((voice) =>
    voice.lang.toLowerCase().startsWith("fr"),
  );
  const voice =
    frenchVoices.find((item) =>
      /male|homme|daniel|thomas|henri|david|paul/i.test(item.name),
    ) ??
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

const translateVisibleWord = (word: string, language: string) =>
  lookupOfflineTranslation(word, language) ??
  (language === "ar"
    ? "لا توجد ترجمة محلية لهذه الكلمة بعد"
    : "Not in the offline glossary yet");

export const SmartText = ({ text, nativeLanguage, className }: Props) => {
  // Keep apostrophe contractions together; split compounds so each word has its own entry.
  const tokens = useMemo(
    () => text.split(/(\s+|[-–—/])/u),
    [text],
  );
  const [activeWord, setActiveWord] = useState<string | null>(null);

  return (
    <span className={className}>
      {tokens.map((token, index) => {
        // Only French/Latin words are treated as vocabulary. Arabic text remains untouched.
        if (!/[A-Za-zÀ-ÿŒœÆæ]/u.test(token)) {
          return <span key={index}>{token}</span>;
        }

        const cleanWord = token.replace(
          /^[^\p{L}\p{M}]+|[^\p{L}\p{M}'’-]+$/gu,
          "",
        );
        if (!cleanWord || !/[A-Za-zÀ-ÿŒœÆæ]/u.test(cleanWord)) {
          return <span key={index}>{token}</span>;
        }

        const isActive = activeWord === cleanWord;
        const meaning = isActive
          ? translateVisibleWord(cleanWord, nativeLanguage)
          : "";

        return (
          <span
            key={index}
            className="readdy-smart-word"
            onMouseEnter={() => {
              setActiveWord(cleanWord);
              pronounceWord(cleanWord);
            }}
            onMouseLeave={() =>
              setActiveWord((current) =>
                current === cleanWord ? null : current,
              )
            }
            onFocus={() => {
              setActiveWord(cleanWord);
              pronounceWord(cleanWord);
            }}
            onBlur={() =>
              setActiveWord((current) =>
                current === cleanWord ? null : current,
              )
            }
            tabIndex={0}
            aria-label={`${cleanWord}. Hover to hear pronunciation and see the offline translation.`}
          >
            {token}
            {isActive && (
              <span
                className="readdy-word-popover"
                role="tooltip"
                dir={nativeLanguage === "ar" ? "rtl" : "ltr"}
              >
                <span className="readdy-word-translation">{meaning}</span>
                <span className="readdy-word-language">
                  {languageNames[nativeLanguage] ?? languageNames.ar}
                </span>
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
};
