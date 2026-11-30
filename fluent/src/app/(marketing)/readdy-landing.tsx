"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, BookOpenText, Check, ChevronDown,
  Headphones, Languages, Mic2, RotateCcw, Sparkles, Target, Volume2, Zap,
} from "lucide-react";
import {
  ClerkLoaded, Show, SignInButton, SignUpButton,
} from "@clerk/nextjs";

const vocabulary = {
  grand: {
    word: "grand", ipa: "/ɡʁɑ̃/", kind: "adjectif", meaning: "كبير",
    synonym: "immense", antonym: "petit", example: "Une grande maison.",
  },
  cafe: { word: "café", ipa: "/ka.fe/", kind: "nom masculin", meaning: "قهوة", synonym: "—", antonym: "—", example: "Un café noir, s’il vous plaît." },
  voudrais: {
    word: "voudrais", ipa: "/vu.dʁɛ/", kind: "verbe · conditionnel de vouloir",
    meaning: "أودّ", synonym: "souhaiterais", antonym: "—",
    example: "Je voudrais réserver une table.",
  },
  pourtant: {
    word: "pourtant", ipa: "/puʁ.tɑ̃/", kind: "adverbe",
    meaning: "مع ذلك", synonym: "néanmoins", antonym: "—",
    example: "Il pleut, pourtant elle sort.",
  },
};

const questions = [
  { prompt: "Je voudrais un café, s’il vous plaît.", choices: ["I would like a coffee, please.", "I am drinking coffee.", "Where is the café?"], answer: 0, hint: "« Je voudrais » is a polite way to express what you would like." },
  { prompt: "Elle habite près de la gare.", choices: ["She works at the station.", "She lives near the station.", "She is leaving the station."], answer: 1, hint: "« Habiter » means to live somewhere; « près de » means near." },
  { prompt: "Nous avons terminé notre travail.", choices: ["We have finished our work.", "We are starting our work.", "We have forgotten our work."], answer: 0, hint: "« Avons terminé » is the passé composé of terminer." },
];

const reviewCards = [
  { question: "How do you say “thank you” in French?", answer: "Merci" },
  { question: "What does “pourtant” mean?", answer: "However / ومع ذلك" },
  { question: "Complete: Je ___ un thé.", answer: "voudrais" },
];

function speak(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const utterance = new SpeechSynthesisUtterance(text);
  const frenchVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("fr"));
  utterance.lang = frenchVoice?.lang ?? "fr-FR";
  if (frenchVoice) utterance.voice = frenchVoice;
  utterance.rate = 0.88;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  return true;
}

export default function ReaddyLanding() {
  const [selectedWord, setSelectedWord] = useState<keyof typeof vocabulary>("voudrais");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [interval, setInterval] = useState(0);
  const [audioMessage, setAudioMessage] = useState("");

  const currentQuestion = questions[questionIndex];
  const currentWord = vocabulary[selectedWord];

  function playFrench(text: string) {
    setAudioMessage(speak(text) ? "Audio is playing. Voice quality depends on your device and browser." : "Speech audio is not supported by this browser.");
  }

  function nextQuestion() {
    setQuestionIndex((index) => (index + 1) % questions.length);
    setAnswer(null);
  }

  function rateReview(mastered: boolean) {
    setInterval((value) => mastered ? Math.min(value + 1, 4) : 0);
    setReviewIndex((index) => (index + 1) % reviewCards.length);
    setRevealed(false);
  }

  return (
    <div className="w-full overflow-hidden">
      <section className="relative isolate overflow-hidden bg-[#F7F6FC] dark:bg-[#0B1222]">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-48 h-[560px] w-[560px] rounded-full bg-[#C9BEFF]/45 blur-[110px] dark:bg-[#7657E8]/20" />
          <div className="absolute -bottom-64 left-[12%] h-[440px] w-[440px] rounded-full bg-[#E8E3FF] blur-[110px] dark:bg-[#31235F]/35" />
          <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(8,14,33,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(8,14,33,.12)_1px,transparent_1px)] [background-size:52px_52px] dark:opacity-[0.08]" />
        </div>
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[.92fr_1.08fr] lg:gap-8 lg:pb-28 lg:pt-24">
          <div className="relative z-10 max-w-[600px]">
            <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DED8F8] bg-white/75 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[.17em] text-[#6149C7] shadow-sm backdrop-blur dark:border-[#493B80] dark:bg-[#151E33]/80 dark:text-[#C8BCFF]"><Sparkles className="h-3.5 w-3.5" /> French, one clear step at a time</span>
            <h1 className="max-w-[660px] text-[clamp(3.15rem,6.3vw,5.8rem)] font-extrabold leading-[.98] tracking-[-.075em] text-[#080E21] dark:text-white">Learn French the way it <span className="relative inline-block text-[#7657E8]">sticks.<svg className="absolute -bottom-2 left-0 h-4 w-full text-[#A896F7]" viewBox="0 0 220 16" fill="none" aria-hidden="true"><path d="M2 11C54 2 138 2 218 9" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /></svg></span></h1>
            <p className="mt-8 max-w-[510px] text-[17px] leading-8 text-[#586176] dark:text-[#A7B1C5]">Short lessons, words you can explore in context, and focused reviews that help new language stay with you. A clear next step every time you return.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ClerkLoaded><Show when="signed-out"><SignUpButton mode="modal" forceRedirectUrl="/learn"><button className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-[#7657E8] px-7 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(118,87,232,.28)] transition hover:-translate-y-0.5 hover:bg-[#6547D5]">Start learning <ArrowUpRight className="h-4 w-4" /></button></SignUpButton><SignInButton mode="modal" forceRedirectUrl="/learn"><button className="inline-flex h-14 items-center justify-center rounded-2xl border border-[#DCD7EA] bg-white/70 px-7 text-sm font-bold text-[#242B3D] transition hover:border-[#B8A9F3] dark:border-[#34405A] dark:bg-[#111B2F]/70 dark:text-white">I already have an account</button></SignInButton></Show><Show when="signed-in"><Link href="/learn" className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-[#7657E8] px-7 text-sm font-extrabold text-white">Continue learning <ArrowRight className="h-4 w-4" /></Link></Show></ClerkLoaded>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[#747D91] dark:text-[#8E9AB1]"><span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#7657E8]" /> Learn at your own pace</span><span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#7657E8]" /> Practice with purpose</span></div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px]">
            <div className="absolute -inset-5 rounded-[38px] bg-gradient-to-br from-[#DAD2FF] via-[#F2EFFF] to-[#E6EAFB] blur-2xl dark:from-[#35256B]/60 dark:via-[#1C2544]/60 dark:to-[#18243A]/60" />
            <div className="relative rounded-[30px] border border-white/90 bg-white/90 p-4 shadow-[0_32px_90px_rgba(34,28,83,.17)] backdrop-blur-xl dark:border-[#34405A] dark:bg-[#101A2D]/95 sm:rounded-[34px] sm:p-6">
              <div className="flex items-center justify-between border-b border-[#ECEAF2] pb-4 dark:border-[#29364D]"><div><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#969CAF]">Interactive lesson · Au café</p><p className="mt-1 text-sm font-extrabold text-[#182035] dark:text-white">Understand the sentence</p></div><span className="rounded-full bg-[#F0ECFF] px-3 py-1.5 text-[10px] font-extrabold text-[#684ED4] dark:bg-[#2C2454] dark:text-[#D7CEFF]">A1 · 03 / 08</span></div>
              <div className="my-5 h-2 overflow-hidden rounded-full bg-[#EEEAFE] dark:bg-[#2C2454]"><div className="h-full w-[38%] rounded-full bg-[#7657E8]" /></div>
              <p className="text-xs font-semibold text-[#7C8497] dark:text-[#A7B1C5]">Choose a word to explore its meaning and pronunciation.</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-3 text-[clamp(1.4rem,3vw,2rem)] font-extrabold leading-relaxed tracking-[-.04em] text-[#111A30] dark:text-white" lang="fr">
                {(["Je", "voudrais", "un", "café", "s’il vous plaît"] as const).map((word) => {
                  const key = word === "voudrais" ? "voudrais" : word === "café" ? "cafe" : word === "s’il vous plaît" ? "pourtant" : null;
                  return <button key={word} onClick={() => key && setSelectedWord(key)} className={key ? "rounded-md border-b-2 border-dashed border-[#7657E8] px-1 transition hover:bg-[#EEEAFE] dark:hover:bg-[#2C2454]" : "px-1"}>{word}</button>;
                })}
                <span>,</span>
              </div>
              <div className="mt-5 rounded-2xl bg-[#F2EEFF] p-4 dark:bg-[#211B40]">
                <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-lg font-extrabold text-[#33266E] dark:text-[#E2DBFF]" lang="fr">{currentWord.word}</p><p className="mt-1 text-xs font-semibold text-[#8177A8] dark:text-[#B8AFE0]">{currentWord.ipa} · {currentWord.kind}</p></div><button onClick={() => playFrench(currentWord.word)} className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-3 text-xs font-extrabold text-[#684ED4] shadow-sm dark:bg-[#352B61] dark:text-white"><Volume2 className="h-4 w-4" /> Listen</button></div>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs"><div><span className="font-bold text-[#8A80B3]">Meaning</span><p className="mt-1 font-extrabold text-[#33266E] dark:text-[#E2DBFF]">{currentWord.meaning}</p></div><div><span className="font-bold text-[#8A80B3]">Synonym</span><p className="mt-1 font-extrabold text-[#33266E] dark:text-[#E2DBFF]" lang="fr">{currentWord.synonym}</p></div><div><span className="font-bold text-[#8A80B3]">Antonym</span><p className="mt-1 font-extrabold text-[#33266E] dark:text-[#E2DBFF]" lang="fr">{currentWord.antonym}</p></div><div><span className="font-bold text-[#8A80B3]">Example</span><p className="mt-1 font-bold text-[#33266E] dark:text-[#E2DBFF]" lang="fr">{currentWord.example}</p></div></div>
              </div>
              <div className="mt-5"><p className="mb-3 text-xs font-bold text-[#7C8497] dark:text-[#A7B1C5]">What does the sentence mean?</p><div className="grid gap-2">{currentQuestion.choices.map((choice, index) => <button key={choice} onClick={() => setAnswer(index)} className={"rounded-xl border px-4 py-3 text-left text-xs font-bold transition " + (answer === index ? index === currentQuestion.answer ? "border-[#1F9D6B] bg-[#1F9D6B]/10 text-[#16845A]" : "border-[#D1435B] bg-[#D1435B]/10 text-[#C23A52]" : "border-[#E8E5F0] bg-white text-[#333B50] hover:border-[#A996F2] dark:border-[#34405A] dark:bg-[#111B2F] dark:text-[#D7DDEC]")}>{choice}</button>)}</div>{answer !== null && <div className="mt-3 flex items-start justify-between gap-3"><p className={"text-xs font-semibold " + (answer === currentQuestion.answer ? "text-[#16845A]" : "text-[#C23A52]")}>{answer === currentQuestion.answer ? "Correct. " : "Not quite. "}{currentQuestion.hint}</p><button onClick={nextQuestion} className="shrink-0 text-xs font-extrabold text-[#7657E8]">Next <ArrowRight className="inline h-3 w-3" /></button></div>}</div>
              {audioMessage && <p className="mt-3 text-[10px] text-[#8B91A4]">{audioMessage}</p>}
            </div>
            <div className="absolute -right-4 top-10 hidden rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-xl sm:block dark:border-[#34405A] dark:bg-[#111B2F]"><div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-xl bg-[#EEEAFE] text-[#7657E8] dark:bg-[#2C2454]"><Headphones className="h-4 w-4" /></span><span className="text-xs font-extrabold text-[#172039] dark:text-white">Listen · read · recall</span></div></div>
          </div>
        </div>
        <div className="border-t border-[#E9E5F4] bg-white/55 dark:border-[#26334A] dark:bg-[#0D1729]/70"><div className="mx-auto grid max-w-[1240px] gap-4 px-5 py-5 sm:grid-cols-3 sm:px-8"><div className="flex items-center gap-3"><BookOpenText className="h-5 w-5 text-[#7657E8]" /><span className="text-xs font-bold text-[#555F75] dark:text-[#C0C8D7]">Structured lessons</span></div><div className="flex items-center gap-3"><Languages className="h-5 w-5 text-[#7657E8]" /><span className="text-xs font-bold text-[#555F75] dark:text-[#C0C8D7]">Words in context</span></div><div className="flex items-center gap-3"><Target className="h-5 w-5 text-[#7657E8]" /><span className="text-xs font-bold text-[#555F75] dark:text-[#C0C8D7]">Focused revision</span></div></div></div>
      </section>

      <section id="experience" className="bg-white py-24 dark:bg-[#0B1222] sm:py-28"><div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2"><div><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#7657E8]">Vocabulary, made useful</span><h2 className="mt-5 max-w-[540px] text-4xl font-extrabold leading-[1.08] tracking-[-.06em] text-[#080E21] dark:text-white sm:text-5xl">Every word is a doorway.</h2><p className="mt-5 max-w-[500px] text-base leading-8 text-[#687187] dark:text-[#A7B1C5]">Explore a word without losing the sentence around it. See its meaning, pronunciation, grammar, examples and useful relationships — with Arabic as a separate support.</p><div className="mt-7 space-y-3 text-sm font-semibold text-[#4E596F] dark:text-[#C0C8D7]"><p className="flex items-center gap-3"><Check className="h-4 w-4 text-[#7657E8]" /> Pronunciation and phonetic transcription</p><p className="flex items-center gap-3"><Check className="h-4 w-4 text-[#7657E8]" /> Synonyms and antonyms in French</p><p className="flex items-center gap-3"><Check className="h-4 w-4 text-[#7657E8]" /> Contextual examples and translation</p></div></div>
          <div className="rounded-[28px] border border-[#E9E6F1] bg-[#FBFAFE] p-7 shadow-[0_24px_60px_rgba(34,28,83,.07)] dark:border-[#26334A] dark:bg-[#111B2F] sm:p-9"><div className="flex items-center justify-between"><span className="text-[10px] font-extrabold uppercase tracking-[.17em] text-[#9299AA]">Word explorer</span><span className="rounded-full bg-[#EEEAFE] px-3 py-1 text-[9px] font-extrabold text-[#7657E8] dark:bg-[#2C2454]">French · A1+</span></div><p className="mt-7 text-4xl font-extrabold tracking-[-.05em] text-[#111A30] dark:text-white" lang="fr">voudrais</p><p className="mt-2 text-sm font-semibold text-[#8B91A4]">/vu.dʁɛ/ · verbe, conditionnel de vouloir</p><div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-white p-4 dark:bg-[#18243A]"><p className="text-[10px] font-bold uppercase text-[#969CAF]">Synonyme</p><p className="mt-2 font-extrabold text-[#7657E8]" lang="fr">souhaiterais</p></div><div className="rounded-2xl bg-white p-4 dark:bg-[#18243A]"><p className="text-[10px] font-bold uppercase text-[#969CAF]">Meaning</p><p className="mt-2 font-extrabold text-[#172039] dark:text-white">أودّ</p></div></div><div className="mt-4 rounded-2xl bg-[#F0EDFA] p-4 dark:bg-[#211B40]"><p className="text-[10px] font-bold uppercase text-[#8C82B6]">Example in context</p><p className="mt-2 font-bold text-[#33266E] dark:text-[#E2DBFF]" lang="fr">« Je voudrais réserver une table. »</p></div><button onClick={() => playFrench("Je voudrais réserver une table.")} className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#7657E8]"><Volume2 className="h-4 w-4" /> Hear the example</button></div>
        </div>
      </div></section>

      <section id="paths" className="bg-[#F7F6FC] py-24 dark:bg-[#0D1729] sm:py-28"><div className="mx-auto max-w-[1240px] px-5 sm:px-8"><div className="max-w-[650px]"><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#7657E8]">Learning paths</span><h2 className="mt-5 text-4xl font-extrabold tracking-[-.06em] text-[#080E21] dark:text-white sm:text-5xl">A roadmap from A1 to C2.</h2><p className="mt-5 text-base leading-8 text-[#687187] dark:text-[#A7B1C5]">The CEFR levels give your learning a clear direction. Available courses and lessons depend on what has been released in the app.</p></div><div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">{[["A1","Beginner","First words and everyday basics"],["A2","Elementary","Routine conversations"],["B1","Intermediate","Opinions and connected ideas"],["B2","Upper-intermediate","Independent communication"],["C1","Advanced","Nuance and complex texts"],["C2","Proficient","Precision and flexibility"]].map(([level,title,desc],i)=><div key={level} className="relative rounded-2xl border border-[#E7E3F1] bg-white p-5 dark:border-[#2A3850] dark:bg-[#111B2F]"><span className={"grid h-11 w-11 place-items-center rounded-full text-sm font-extrabold " + (i===0 ? "bg-[#7657E8] text-white" : "bg-[#EEEAFE] text-[#7657E8] dark:bg-[#2C2454]")}>{level}</span><h3 className="mt-5 text-sm font-extrabold text-[#172039] dark:text-white">{title}</h3><p className="mt-2 text-xs leading-6 text-[#7B8498] dark:text-[#A7B1C5]">{desc}</p></div>)}</div></div></section>

      <section id="momentum" className="bg-white py-24 dark:bg-[#0B1222] sm:py-28"><div className="mx-auto grid max-w-[1120px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2"><div><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#7657E8]">Practice Hub</span><h2 className="mt-5 max-w-[520px] text-4xl font-extrabold leading-[1.08] tracking-[-.06em] text-[#080E21] dark:text-white sm:text-5xl">Review before it slips away.</h2><p className="mt-5 max-w-[490px] text-base leading-8 text-[#687187] dark:text-[#A7B1C5]">Bring completed questions back as recall cards. Reveal the answer, decide whether you know it, and build a steady revision habit.</p><div className="mt-7 flex flex-wrap gap-3"><span className="rounded-full bg-[#F0ECFF] px-3 py-2 text-xs font-extrabold text-[#684ED4] dark:bg-[#2C2454]">Active recall</span><span className="rounded-full bg-[#F0ECFF] px-3 py-2 text-xs font-extrabold text-[#684ED4] dark:bg-[#2C2454]">Spaced intervals</span><span className="rounded-full bg-[#F0ECFF] px-3 py-2 text-xs font-extrabold text-[#684ED4] dark:bg-[#2C2454]">Mistake review</span></div><p className="mt-5 text-xs leading-6 text-[#9299AA]">This is an interactive preview. Your actual review schedule and available review tools are managed inside the app.</p></div>
        <div className="rounded-[28px] border border-[#E9E6F1] bg-[#FBFAFE] p-6 shadow-[0_24px_60px_rgba(34,28,83,.07)] dark:border-[#26334A] dark:bg-[#111B2F] sm:p-8"><div className="flex items-center justify-between"><span className="text-[10px] font-extrabold uppercase tracking-[.17em] text-[#9299AA]">Recall card</span><span className="text-xs font-bold text-[#9299AA]">{reviewIndex+1} / {reviewCards.length}</span></div><div className="my-8 min-h-[118px] text-center"><p className="text-lg font-extrabold leading-8 text-[#172039] dark:text-white">{reviewCards[reviewIndex].question}</p>{revealed && <p className="mt-5 text-2xl font-extrabold text-[#7657E8]" lang="fr">{reviewCards[reviewIndex].answer}</p>}</div>{!revealed ? <button onClick={() => setRevealed(true)} className="h-12 w-full rounded-xl bg-[#7657E8] text-sm font-extrabold text-white">Reveal answer</button> : <div className="grid grid-cols-2 gap-3"><button onClick={() => rateReview(false)} className="h-12 rounded-xl border border-[#E2DDEC] bg-white text-xs font-extrabold text-[#515B70] dark:border-[#34405A] dark:bg-[#18243A] dark:text-white">Needs review</button><button onClick={() => rateReview(true)} className="h-12 rounded-xl bg-[#7657E8] text-xs font-extrabold text-white">I knew it</button></div>}<div className="mt-6 flex items-center justify-between gap-2">{["1 day","3 days","7 days","14 days","30 days"].map((label,i)=><span key={label} className={"rounded-full px-2 py-1.5 text-[9px] font-extrabold " + (i===interval ? "bg-[#7657E8] text-white" : "bg-[#EEEAFE] text-[#8177A8] dark:bg-[#2C2454] dark:text-[#B8AFE0]")}>{label}</span>)}</div></div>
      </div></section>

      <section id="how-it-works" className="bg-[#080E21] py-24 text-white sm:py-28"><div className="mx-auto max-w-[1240px] px-5 sm:px-8"><div className="grid gap-8 lg:grid-cols-2 lg:items-end"><div><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#B7A9F5]">Beyond reading</span><h2 className="mt-5 max-w-[540px] text-4xl font-extrabold leading-[1.08] tracking-[-.06em] sm:text-5xl">Hear it. Say it. Learn with intention.</h2></div><p className="max-w-[510px] text-sm leading-7 text-[#A5AEC2] lg:justify-self-end">Language learning needs more than looking at words. Readdy brings together guided practice, listening, and opportunities to use what you have learned.</p></div><div className="mt-14 grid gap-4 md:grid-cols-3"><article className="rounded-[24px] border border-white/10 bg-white/[.045] p-7"><Headphones className="h-6 w-6 text-[#A99AF0]" /><h3 className="mt-7 text-lg font-extrabold">Listening</h3><p className="mt-3 text-sm leading-7 text-[#A5AEC2]">Listen to French phrases and replay them when you need another attempt. Voice availability and quality depend on your device.</p><button onClick={() => playFrench("Bonjour, comment allez-vous ?")} className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#C9BEFF]"><Volume2 className="h-4 w-4" /> Play a sample</button></article><article className="rounded-[24px] border border-white/10 bg-white/[.045] p-7"><Mic2 className="h-6 w-6 text-[#A99AF0]" /><h3 className="mt-7 text-lg font-extrabold">Speaking practice</h3><p className="mt-3 text-sm leading-7 text-[#A5AEC2]">Use speaking activities where supported. Speech recognition can show what a browser heard; it is not the same as a reliable pronunciation score.</p></article><article className="rounded-[24px] border border-white/10 bg-white/[.045] p-7"><Zap className="h-6 w-6 text-[#A99AF0]" /><h3 className="mt-7 text-lg font-extrabold">A daily rhythm</h3><p className="mt-3 text-sm leading-7 text-[#A5AEC2]">Keep your learning manageable with clear next steps, goals, and progress indicators inside the app.</p></article></div>{audioMessage && <p className="mt-5 text-xs text-[#A5AEC2]">{audioMessage}</p>}</div></section>

      <section className="bg-[#F7F6FC] py-24 dark:bg-[#0D1729] sm:py-28"><div className="mx-auto grid max-w-[1120px] gap-12 px-5 sm:px-8 lg:grid-cols-2"><div><span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-[#7657E8]">Method</span><h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-.06em] text-[#080E21] dark:text-white sm:text-5xl">Recall beats rereading.</h2><p className="mt-5 text-base leading-8 text-[#687187] dark:text-[#A7B1C5]">Readdy encourages active recall and spaced practice: retrieve an answer, check what you know, and return to challenging material over time.</p><div className="mt-8 flex items-center gap-3 rounded-2xl border border-[#E7E3F1] bg-white p-4 dark:border-[#2A3850] dark:bg-[#111B2F]"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#EEEAFE] text-[#7657E8] dark:bg-[#2C2454]"><RotateCcw className="h-5 w-5" /></span><div><p className="text-sm font-extrabold text-[#172039] dark:text-white">A simple learning loop</p><p className="mt-1 text-xs text-[#81899B] dark:text-[#A7B1C5]">Learn → retrieve → review → build confidence</p></div></div></div><div className="space-y-3"><details className="group rounded-2xl border border-[#E7E3F1] bg-white p-5 dark:border-[#2A3850] dark:bg-[#111B2F]"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-extrabold text-[#172039] dark:text-white">Which language can I learn?<ChevronDown className="h-4 w-4 text-[#7657E8] transition group-open:rotate-180" /></summary><p className="mt-3 text-sm leading-7 text-[#7B8498] dark:text-[#A7B1C5]">French is the current learning focus. Available courses are shown in the course selector inside the app.</p></details><details className="group rounded-2xl border border-[#E7E3F1] bg-white p-5 dark:border-[#2A3850] dark:bg-[#111B2F]"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-extrabold text-[#172039] dark:text-white">Do I need an account?<ChevronDown className="h-4 w-4 text-[#7657E8] transition group-open:rotate-180" /></summary><p className="mt-3 text-sm leading-7 text-[#7B8498] dark:text-[#A7B1C5]">Create an account to use the learning space and keep your account-based learning progress.</p></details><details className="group rounded-2xl border border-[#E7E3F1] bg-white p-5 dark:border-[#2A3850] dark:bg-[#111B2F]"><summary className="flex cursor-pointer list-none items-center justify-between text-sm font-extrabold text-[#172039] dark:text-white">Will Readdy make me fluent?<ChevronDown className="h-4 w-4 text-[#7657E8] transition group-open:rotate-180" /></summary><p className="mt-3 text-sm leading-7 text-[#7B8498] dark:text-[#A7B1C5]">No app can promise fluency. Readdy provides structure and practice; progress depends on consistent study and real-world use.</p></details></div></div></section>

      <section className="bg-white px-5 py-20 dark:bg-[#0B1222] sm:px-8 sm:py-24"><div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[32px] bg-[#7657E8] px-7 py-14 text-center text-white shadow-[0_24px_70px_rgba(91,68,193,.23)] sm:px-12 sm:py-20"><div className="pointer-events-none absolute -left-20 -top-36 h-[330px] w-[330px] rounded-full border border-white/15" /><div className="pointer-events-none absolute -bottom-52 -right-20 h-[430px] w-[430px] rounded-full border border-white/15" /><div className="relative mx-auto max-w-[700px]"><span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[.18em]"><Sparkles className="h-3.5 w-3.5" /> Your next step starts here</span><h2 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-.055em] sm:text-6xl">Your next French word is waiting.</h2><p className="mx-auto mt-5 max-w-[520px] text-sm leading-7 text-white/80 sm:text-base">Start with one lesson. Bring your curiosity. Let the progress take shape.</p><div className="mt-8 flex justify-center"><ClerkLoaded><Show when="signed-out"><SignUpButton mode="modal" forceRedirectUrl="/learn"><button className="inline-flex h-14 items-center gap-3 rounded-2xl bg-white px-7 text-sm font-extrabold text-[#5D43C2] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F6F3FF]">Get started with Readdy <ArrowRight className="h-4 w-4" /></button></SignUpButton></Show><Show when="signed-in"><Link href="/learn" className="inline-flex h-14 items-center gap-3 rounded-2xl bg-white px-7 text-sm font-extrabold text-[#5D43C2] shadow-lg">Go to your learning space <ArrowRight className="h-4 w-4" /></Link></Show></ClerkLoaded></div></div></div></section>
    </div>
  );
}
