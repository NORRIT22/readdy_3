"use client";

import { useEffect, useMemo, useState } from "react";
import { Volume2, VolumeX, RotateCcw } from "lucide-react";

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
    french[0] ??
    voices[0]
  );
};

export const QuestionAudio = ({
  text,
  questionKey,
  nativeLanguage,
  onNativeLanguageChange,
}: Props) => {
  const [enabled, setEnabled] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const [voiceLabel, setVoiceLabel] = useState("الصوت الفرنسي");

  const spokenText = useMemo(() => text.replace(/\s+/g, " ").trim(), [text]);

  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !spokenText) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(spokenText);
    const voices = window.speechSynthesis.getVoices();
    const voice = pickFrenchVoice(voices);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || "fr-FR";
      setVoiceLabel(/male|homme|daniel|thomas|henri|david|paul/i.test(voice.name) ? "صوت رجالي" : "الصوت الفرنسي المتاح");
    } else {
      utterance.lang = "fr-FR";
      setVoiceLabel("الصوت الفرنسي الافتراضي");
    }
    utterance.rate = 0.9;
    utterance.pitch = 0.92;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (!enabled) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
      return;
    }
    const timer = window.setTimeout(speak, 260);
    return () => {
      window.clearTimeout(timer);
      window.speechSynthesis?.cancel();
      setSpeaking(false);
    };
    // questionKey intentionally restarts speech for each new question.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionKey, enabled, spokenText]);

  useEffect(() => {
    const refresh = () => {
      const voice = pickFrenchVoice(window.speechSynthesis.getVoices());
      if (voice && /male|homme|daniel|thomas|henri|david|paul/i.test(voice.name)) {
        setVoiceLabel("صوت رجالي");
      }
    };
    window.speechSynthesis?.addEventListener?.("voiceschanged", refresh);
    refresh();
    return () => window.speechSynthesis?.removeEventListener?.("voiceschanged", refresh);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#7657E8]/15 bg-white/75 px-3 py-2.5 shadow-sm dark:bg-[#111b2f]/80">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={speak}
          disabled={!spokenText}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7657E8] text-white shadow-sm transition hover:scale-105 hover:bg-[#6545d5] disabled:opacity-50"
          aria-label="إعادة الاستماع إلى السؤال"
          title="إعادة الاستماع"
        >
          {speaking ? <Volume2 className="h-5 w-5 animate-pulse" /> : <RotateCcw className="h-4 w-4" />}
        </button>
        <div className="leading-tight">
          <p className="text-xs font-bold text-[#080E21] dark:text-white">استمع إلى السؤال</p>
          <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">{voiceLabel} · {speaking ? "يقرأ الآن" : "اضغط لإعادة التشغيل"}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <label className="sr-only" htmlFor="readdy-native-language">لغة الترجمة</label>
        <select
          id="readdy-native-language"
          value={nativeLanguage}
          onChange={(event) => onNativeLanguageChange(event.target.value)}
          className="h-9 rounded-lg border border-slate-200 bg-transparent px-2 text-xs font-semibold text-slate-700 outline-none focus:border-[#7657E8] dark:border-slate-700 dark:text-slate-200"
        >
          {languageOptions.map((language) => (
            <option key={language.value} value={language.value}>{language.label}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setEnabled((value) => !value)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label={enabled ? "إيقاف القراءة التلقائية" : "تشغيل القراءة التلقائية"}
          title={enabled ? "إيقاف القراءة التلقائية" : "تشغيل القراءة التلقائية"}
        >
          {enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
};
