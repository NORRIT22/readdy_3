"use client";

import { useEffect, useMemo, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

type Props = {
  text: string;
  questionKey: number;
  nativeLanguage: string;
  onNativeLanguageChange: (value: string) => void;
};

const languageOptions = [
  { value: "ar", label: "العربية" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
];

const pickFrenchVoice = (voices: SpeechSynthesisVoice[]) => {
  const french = voices.filter((voice) => voice.lang.toLowerCase().startsWith("fr"));
  return (
    french.find((voice) => /male|homme|daniel|thomas|henri|david|paul/i.test(voice.name)) ??
    french.find((voice) => /fr-fr/i.test(voice.lang)) ??
    french[0]
  );
};

export const QuestionAudio = ({
  text,
  questionKey,
  nativeLanguage,
  onNativeLanguageChange,
}: Props) => {
  const [automaticReading, setAutomaticReading] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const spokenText = useMemo(() => text.replace(/\s+/g, " ").trim(), [text]);

  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !spokenText) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spokenText);
    const voice = pickFrenchVoice(window.speechSynthesis.getVoices());

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || "fr-FR";
    } else {
      utterance.lang = "fr-FR";
    }

    utterance.rate = 0.9;
    utterance.pitch = 0.94;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!automaticReading) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
      return;
    }

    const timer = window.setTimeout(speak, 220);
    return () => {
      window.clearTimeout(timer);
      window.speechSynthesis?.cancel();
      setSpeaking(false);
    };
    // A new question intentionally starts a new reading.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionKey, automaticReading, spokenText]);

  return (
    <div className="readdy-audio-tools" aria-label="أدوات الاستماع والترجمة">
      <div className="readdy-audio-main">
        <button
          type="button"
          onClick={speak}
          disabled={!spokenText}
          className="readdy-audio-play"
          aria-label="إعادة الاستماع إلى السؤال"
          title="إعادة الاستماع"
        >
          <Volume2 className={"h-4 w-4 " + (speaking ? "animate-pulse" : "")} />
        </button>
        <div className="readdy-audio-copy">
          <span className="readdy-audio-title">استمع إلى السؤال</span>
          <span className="readdy-audio-state" aria-live="polite">
            {speaking ? "يُقرأ الآن" : automaticReading ? "القراءة التلقائية مفعّلة" : "القراءة التلقائية متوقفة"}
          </span>
        </div>
      </div>

      <span className="readdy-audio-divider" aria-hidden="true" />

      <div className="readdy-language-wrap">
        <label className="readdy-language-label" htmlFor="readdy-native-language">الترجمة</label>
        <select
          id="readdy-native-language"
          value={nativeLanguage}
          onChange={(event) => onNativeLanguageChange(event.target.value)}
          className="readdy-language-select"
          aria-label="لغة ترجمة الكلمات"
        >
          {languageOptions.map((language) => (
            <option key={language.value} value={language.value}>{language.label}</option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={() => setAutomaticReading((value) => !value)}
        className="readdy-audio-auto"
        aria-label={automaticReading ? "إيقاف القراءة التلقائية" : "تشغيل القراءة التلقائية"}
        title={automaticReading ? "إيقاف القراءة التلقائية" : "تشغيل القراءة التلقائية"}
        aria-pressed={automaticReading}
      >
        {automaticReading ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>
    </div>
  );
};
