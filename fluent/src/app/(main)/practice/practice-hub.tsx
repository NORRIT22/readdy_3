"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Brain,
  Check,
  ChevronLeft,
  Headphones,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";

type PracticeItem = {
  id: number;
  prompt: string;
  answer: string;
  lessonId: number;
  lessonTitle: string;
};

type ReviewRecord = {
  level: number;
  dueAt: number;
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;
type SpeechWindow = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
};

type Props = {
  userId: string;
  courseTitle: string;
  items: PracticeItem[];
};

const REVIEW_INTERVALS = [1, 3, 7, 14, 30];
const SESSION_SIZE = 12;

export const PracticeHub = ({ userId, courseTitle, items }: Props) => {
  const [mode, setMode] = useState<"cards" | "speaking">("cards");
  const [reviewRecords, setReviewRecords] = useState<Record<number, ReviewRecord>>({});
  const [deck, setDeck] = useState<PracticeItem[]>([]);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [reviewReady, setReviewReady] = useState(false);
  const [knownCount, setKnownCount] = useState(0);
  const [againCount, setAgainCount] = useState(0);
  const [speechIndex, setSpeechIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [speechMessage, setSpeechMessage] = useState("");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const storageKey = `readdy-review-v1:${userId}`;
  const [now, setNow] = useState(0);
  const dueCount = reviewReady
    ? items.filter((item) => !reviewRecords[item.id] || reviewRecords[item.id].dueAt <= now).length
    : 0;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      let saved: Record<number, ReviewRecord> = {};
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) saved = JSON.parse(raw) as Record<number, ReviewRecord>;
      } catch {
        saved = {};
      }

      const currentTime = Date.now();
      const due = items.filter((item) => !saved[item.id] || saved[item.id].dueAt <= currentTime);
      const initialDeck = due.slice(0, SESSION_SIZE);
      setReviewRecords(saved);
      setDeck(initialDeck);
      setSessionTotal(initialDeck.length);
      setNow(currentTime);
      setReviewReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [items, storageKey]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const currentCard = deck[0];
  const speakingCard = items.length > 0 ? items[speechIndex % items.length] : undefined;
  const completedInSession = sessionTotal - deck.length;

  const playFrench = (text: string) => {
    if (!("speechSynthesis" in window) || !text.trim()) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const frenchVoice =
      voices.find((voice) => voice.lang.toLowerCase().startsWith("fr-fr")) ??
      voices.find((voice) => voice.lang.toLowerCase().startsWith("fr"));
    utterance.lang = frenchVoice?.lang || "fr-FR";
    if (frenchVoice) utterance.voice = frenchVoice;
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };

  const rateCard = (remembered: boolean) => {
    if (!currentCard) return;
    const previous = reviewRecords[currentCard.id]?.level ?? 0;
    const nextLevel = remembered ? Math.min(previous + 1, REVIEW_INTERVALS.length) : 0;
    const delay = remembered
      ? REVIEW_INTERVALS[nextLevel - 1] * 24 * 60 * 60 * 1000
      : 10 * 60 * 1000;
    const nextRecords = {
      ...reviewRecords,
      [currentCard.id]: { level: nextLevel, dueAt: Date.now() + delay },
    };

    setReviewRecords(nextRecords);
    window.localStorage.setItem(storageKey, JSON.stringify(nextRecords));
    if (remembered) setKnownCount((value) => value + 1);
    else setAgainCount((value) => value + 1);
    setDeck((value) => value.slice(1));
    setRevealed(false);
  };

  const restartSession = (reviewAll = false) => {
    const now = Date.now();
    const due = items.filter((item) => !reviewRecords[item.id] || reviewRecords[item.id].dueAt <= now);
    const nextDeck = (reviewAll ? items : due).slice(0, SESSION_SIZE);
    setDeck(nextDeck);
    setSessionTotal(nextDeck.length);
    setKnownCount(0);
    setAgainCount(0);
    setRevealed(false);
  };

  const startSpeaking = () => {
    if (!speakingCard) return;
    setTranscript("");
    setSpeechMessage("");
    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;

    if (!Recognition) {
      setSpeechMessage("التعرّف على الكلام غير متاح في هذا المتصفح. استمع إلى العبارة وردّدها بصوتك.");
      return;
    }

    recognitionRef.current?.stop();
    const recognition = new Recognition();
    recognitionRef.current = recognition;
    recognition.lang = "fr-FR";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
      const heard = event.results[0]?.[0]?.transcript ?? "";
      setTranscript(heard);
      setSpeechMessage("قارن النص الذي التقطه المتصفح بالعبارة الأصلية، ثم أعد المحاولة عند الحاجة.");
    };
    recognition.onerror = (event) => {
      setSpeechMessage(
        event.error === "not-allowed"
          ? "لم يُسمح باستخدام الميكروفون. فعّل الإذن من إعدادات المتصفح."
          : "تعذّر التقاط الصوت. حاول مجددًا في مكان أكثر هدوءًا.",
      );
      setListening(false);
    };
    recognition.onend = () => setListening(false);

    try {
      setListening(true);
      recognition.start();
    } catch {
      setListening(false);
      setSpeechMessage("الميكروفون مشغول حاليًا. أوقف التسجيل السابق ثم حاول مجددًا.");
    }
  };

  const stopSpeaking = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  return (
    <div className="mx-auto w-full max-w-4xl pb-12">
      <header className="mb-7 flex flex-col gap-3 border-b border-border pb-6 pt-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#7657E8]/10 px-3 py-1 text-[11px] font-bold tracking-wide text-[#7657E8] dark:bg-[#7657E8]/20 dark:text-[#C7BAFF]">
            <Sparkles className="h-3.5 w-3.5" />
            YOUR PERSONAL PRACTICE SPACE
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">Practice Hub</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            عُد إلى ما تعلمته، وثبّت المفردات بالتكرار والاستدعاء.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start rounded-xl border border-border bg-card px-3 py-2 text-xs font-semibold text-muted-foreground sm:self-auto">
          <BookOpen className="h-4 w-4 text-[#7657E8]" />
          <span>{courseTitle}</span>
        </div>
      </header>

      <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <BookOpen className="h-4 w-4 text-[#7657E8]" /> بطاقاتك
          </div>
          <p className="text-2xl font-extrabold text-foreground">{items.length}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">من الدروس المكتملة</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
            <Brain className="h-4 w-4 text-[#7657E8]" /> مستحقة للمراجعة
          </div>
          <p className="text-2xl font-extrabold text-foreground">{dueCount}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">وفق جدول التكرار الشخصي</p>
        </div>
        <div className="col-span-2 rounded-2xl border border-[#7657E8]/20 bg-gradient-to-br from-[#7657E8]/10 to-transparent p-4 sm:col-span-1">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#7657E8] dark:text-[#C7BAFF]">
            <Sparkles className="h-4 w-4" /> جلسة قصيرة
          </div>
          <p className="text-2xl font-extrabold text-foreground">12</p>
          <p className="mt-1 text-[11px] text-muted-foreground">بطاقة كحد أقصى في الجلسة</p>
        </div>
      </section>

      <div className="mb-5 flex w-full gap-2 rounded-2xl border border-border bg-muted/60 p-1.5" role="tablist" aria-label="أنواع التدريب">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "cards"}
          onClick={() => setMode("cards")}
          className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold transition-colors ${mode === "cards" ? "bg-card text-[#7657E8] shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
        >
          <Brain className="h-4 w-4" /> بطاقات المراجعة
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "speaking"}
          onClick={() => setMode("speaking")}
          className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold transition-colors ${mode === "speaking" ? "bg-card text-[#7657E8] shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
        >
          <Mic className="h-4 w-4" /> التحدث والنطق
        </button>
      </div>

      {!reviewReady ? (
        <div className="rounded-3xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
          جارٍ تجهيز مراجعتك…
        </div>
      ) : mode === "cards" ? (
        items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center">
            <BookOpen className="mx-auto mb-4 h-10 w-10 text-[#7657E8]" />
            <h2 className="text-lg font-bold text-foreground">مكتبتك في انتظار أول درس</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              أكمل بعض الدروس أولًا، وستظهر أسئلتها هنا في بطاقات مراجعة تساعدك على تثبيت ما تعلمته.
            </p>
            <Link href="/learn" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#7657E8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#6547d7]">
              العودة إلى مسار التعلم <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>
        ) : currentCard ? (
          <div className="mx-auto max-w-2xl">
            <div className="mb-3 flex items-center justify-between text-xs font-semibold text-muted-foreground">
              <span>جلسة المراجعة</span>
              <span>{completedInSession + 1} / {sessionTotal}</span>
            </div>
            <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full rounded-full bg-[#7657E8] transition-all duration-300" style={{ width: `${sessionTotal ? (completedInSession / sessionTotal) * 100 : 0}%` }} />
            </div>
            <div className="relative overflow-hidden rounded-[26px] border border-border bg-card p-6 shadow-[0_12px_36px_rgba(8,14,33,0.06)] sm:p-9">
              <div className="mb-8 flex items-center justify-between gap-3">
                <span className="max-w-[75%] truncate rounded-full bg-muted px-3 py-1.5 text-[11px] font-semibold text-muted-foreground">
                  {currentCard.lessonTitle}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7657E8]">RECALL</span>
              </div>
              <p className="mb-3 text-center text-xs font-semibold text-muted-foreground">حاول تذكّر الإجابة قبل كشفها</p>
              <h2 className="min-h-24 text-center text-xl font-bold leading-relaxed text-foreground sm:text-2xl" dir="auto">
                {currentCard.prompt}
              </h2>

              {revealed ? (
                <div className="mt-7 rounded-2xl border border-[#7657E8]/20 bg-[#7657E8]/[0.06] p-5 text-center">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7657E8]">الإجابة الصحيحة</p>
                  <p className="text-xl font-extrabold text-foreground sm:text-2xl" dir="auto">{currentCard.answer}</p>
                  <button
                    type="button"
                    onClick={() => playFrench(currentCard.answer)}
                    className="mx-auto mt-3 inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-[#7657E8] transition hover:bg-[#7657E8]/10"
                  >
                    <Volume2 className="h-4 w-4" /> استمع إلى النطق
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#080E21] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#17213b] dark:bg-[#7657E8] dark:hover:bg-[#6547d7]"
                >
                  اكشف الإجابة <ChevronLeft className="h-4 w-4" />
                </button>
              )}
            </div>

            {revealed && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => rateCard(false)}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-bold text-foreground transition hover:border-amber-400/60 hover:bg-amber-400/5"
                >
                  <RotateCcw className="h-4 w-4 text-amber-500" /> أحتاج مراجعة
                </button>
                <button
                  type="button"
                  onClick={() => rateCard(true)}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#7657E8] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#6547d7]"
                >
                  <Check className="h-4 w-4" /> أتقنتها
                </button>
              </div>
            )}

            <p className="mt-4 text-center text-[11px] text-muted-foreground">
              تقدّمك في البطاقات محفوظ على هذا الجهاز، وتعود البطاقات وفق فواصل زمنية متزايدة.
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-2xl rounded-3xl border border-[#7657E8]/20 bg-card p-7 text-center shadow-sm sm:p-10">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7657E8]/10 text-[#7657E8]">
              <Check className="h-7 w-7" />
            </div>
            <h2 className="text-xl font-extrabold text-foreground">اكتملت جلسة المراجعة</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {dueCount === 0
                ? "مراجعتك محدثة الآن. ستعود البطاقات تلقائيًا عندما يحين موعد مراجعتها."
                : `أتقنت ${knownCount} بطاقة، وحددت ${againCount} بطاقة لتعود خلال عشر دقائق.`}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button type="button" onClick={() => restartSession(dueCount === 0)} className="inline-flex items-center gap-2 rounded-xl bg-[#7657E8] px-5 py-3 text-sm font-bold text-white hover:bg-[#6547d7]">
                <RotateCcw className="h-4 w-4" /> {dueCount === 0 ? "مراجعة شاملة الآن" : "جلسة جديدة"}
              </button>
            </div>
          </div>
        )
      ) : (
        <div className="mx-auto max-w-2xl">
          {speakingCard ? (
            <div className="overflow-hidden rounded-[26px] border border-border bg-card shadow-[0_12px_36px_rgba(8,14,33,0.06)]">
              <div className="border-b border-border bg-muted/40 px-5 py-4">
                <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                  <span className="inline-flex items-center gap-2"><Headphones className="h-4 w-4 text-[#7657E8]" /> تمرين النطق</span>
                  <span>{speechIndex + 1} / {items.length}</span>
                </div>
              </div>
              <div className="p-6 text-center sm:p-9">
                <p className="mb-3 text-xs font-semibold text-muted-foreground">اقرأ العبارة التالية بصوت واضح</p>
                <p className="mb-6 text-sm text-muted-foreground" dir="auto">{speakingCard.prompt}</p>
                <div className="rounded-2xl bg-[#7657E8]/[0.07] px-5 py-7">
                  <p className="text-2xl font-extrabold text-foreground sm:text-3xl" dir="auto">{speakingCard.answer}</p>
                  <button type="button" onClick={() => playFrench(speakingCard.answer)} className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-[#7657E8] transition hover:bg-[#7657E8]/10">
                    <Volume2 className="h-4 w-4" /> استمع أولًا
                  </button>
                </div>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={startSpeaking} disabled={listening} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#7657E8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#6547d7] disabled:cursor-wait disabled:opacity-60">
                    <Mic className="h-4 w-4" /> {listening ? "أستمع إليك…" : "تحدث الآن"}
                  </button>
                  {listening && (
                    <button type="button" onClick={stopSpeaking} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold text-foreground">
                      <MicOff className="h-4 w-4" /> إيقاف
                    </button>
                  )}
                  <button type="button" onClick={() => { setSpeechIndex((value) => (value + 1) % items.length); setTranscript(""); setSpeechMessage(""); }} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-bold text-foreground transition hover:bg-muted">
                    العبارة التالية <ChevronLeft className="h-4 w-4" />
                  </button>
                </div>
                {transcript && (
                  <div className="mt-5 rounded-xl border border-border bg-muted/40 p-4 text-start">
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">ما التقطه المتصفح</p>
                    <p className="font-semibold text-foreground" dir="auto">{transcript}</p>
                  </div>
                )}
                {speechMessage && <p className="mt-4 text-xs leading-6 text-muted-foreground">{speechMessage}</p>}
                <p className="mt-5 text-[10px] leading-5 text-muted-foreground">
                  يعتمد تحويل صوتك إلى نص على دعم المتصفح وإذن الميكروفون، وقد لا يعكس جودة النطق بدقة.
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center text-sm text-muted-foreground">
              أكمل درسًا واحدًا على الأقل لفتح تدريب التحدث.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
