"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  Headphones,
  Languages,
  Mic2,
  PenLine,
  Play,
  Sparkles,
  Volume2,
  WandSparkles,
} from "lucide-react";

type Mode = "reader" | "learn" | "toefl";
type Skill = "Reading" | "Listening" | "Writing" | "Speaking";

const modes: { id: Mode; number: string; title: string; detail: string }[] = [
  { id: "reader", number: "01", title: "Read with context", detail: "Turn real texts into opportunities to understand, explore, and remember." },
  { id: "learn", number: "02", title: "Learn with direction", detail: "Move through structured paths with active practice and visible progress." },
  { id: "toefl", number: "03", title: "Prepare with purpose", detail: "Build the four skills with focused TOEFL-style practice." },
];

const skillCopy: Record<Skill, { label: string; prompt: string; time: string; icon: typeof BookOpen }> = {
  Reading: { label: "Academic reading", prompt: "Read a short academic passage and identify the author’s central claim.", time: "18 min", icon: BookOpen },
  Listening: { label: "Campus conversation", prompt: "Listen for the speaker’s main purpose and the details that support it.", time: "12 min", icon: Headphones },
  Writing: { label: "Build an argument", prompt: "Develop a clear response with relevant reasons and precise examples.", time: "20 min", icon: PenLine },
  Speaking: { label: "Express your idea", prompt: "Organise your response, support your position, and speak with clarity.", time: "8 min", icon: Mic2 },
};

export function ProductShowcase() {
  const [mode, setMode] = useState<Mode>("reader");
  const [saved, setSaved] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [skill, setSkill] = useState<Skill>("Reading");

  const speakFrench = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance("La ville s'éveille doucement.");
    utterance.lang = "fr-FR";
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section id="product-tour" className="relative isolate overflow-hidden bg-[#080E21] py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-44 top-[-8rem] h-[520px] w-[520px] rounded-full bg-[#5942C4]/25 blur-[120px]" />
        <div className="absolute -right-40 bottom-[-12rem] h-[560px] w-[560px] rounded-full bg-[#7657E8]/20 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.18)_1px,transparent_1px)] [background-size:56px_56px]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.76fr_1.24fr] lg:items-center lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C5B9FF]">
              <WandSparkles className="h-3.5 w-3.5" />
              Take a closer look
            </div>
            <h2 className="mt-6 max-w-[560px] text-4xl font-extrabold leading-[1.05] tracking-[-0.06em] sm:text-[3.55rem]">
              One workspace.
              <span className="block text-[#A995FF]">Three ways forward.</span>
            </h2>
            <p className="mt-6 max-w-[430px] text-sm leading-7 text-[#AAB3C7] sm:text-base sm:leading-8">
              Readdy brings language learning, meaningful reading, and exam preparation into one focused experience. Switch between the previews and explore the details.
            </p>

            <div className="mt-9 space-y-2">
              {modes.map((item) => {
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    aria-pressed={active}
                    className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition duration-300 sm:p-5 ${active ? "border-[#8F7AF0]/60 bg-white/[0.09] shadow-[0_12px_35px_rgba(0,0,0,.14)]" : "border-transparent bg-white/[0.025] hover:border-white/10 hover:bg-white/[0.055]"}`}
                  >
                    <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[10px] font-extrabold transition ${active ? "bg-[#7657E8] text-white" : "bg-white/10 text-[#929CB3] group-hover:text-white"}`}>{item.number}</span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-sm font-extrabold ${active ? "text-white" : "text-[#C2C9D7]"}`}>{item.title}</span>
                      <span className="mt-1.5 block text-xs leading-6 text-[#8E9AB2]">{item.detail}</span>
                    </span>
                    <ChevronRight className={`mt-2 h-4 w-4 shrink-0 transition ${active ? "translate-x-0.5 text-[#B9A9FF]" : "text-[#68748C]"}`} />
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8793AC]">
              <span className="h-px w-8 bg-[#7657E8]" />
              Explore the Readdy experience
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[34px] bg-gradient-to-br from-[#7657E8]/25 via-[#4532A5]/10 to-[#9B8CF1]/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#F8F7FC] p-2 shadow-[0_35px_100px_rgba(0,0,0,.35)] sm:rounded-[32px] sm:p-3">
              <div className="flex items-center justify-between rounded-t-[20px] border-b border-[#E8E5F0] bg-white px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#080E21] text-white"><Sparkles className="h-4 w-4 text-[#B9A9FF]" /></div>
                  <div>
                    <p className="text-xs font-extrabold tracking-tight text-[#10182C]">Readdy</p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#9A9EAD]">Product preview</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E5B66B]" />
                  <span className="h-2 w-2 rounded-full bg-[#B7A8F3]" />
                  <span className="h-2 w-2 rounded-full bg-[#A8CDBB]" />
                </div>
              </div>

              <div className="grid min-h-[430px] grid-cols-[54px_1fr] sm:grid-cols-[66px_1fr]">
                <aside className="flex flex-col items-center gap-3 border-r border-[#EAE7F1] bg-[#F2F0F8] py-5">
                  {[BookOpenText, Languages, Headphones, FileText].map((Icon, index) => (
                    <span key={index} className={`flex h-9 w-9 items-center justify-center rounded-xl ${(mode === "reader" && index === 0) || (mode === "learn" && index === 1) || (mode === "toefl" && index === 3) ? "bg-[#7657E8] text-white shadow-md shadow-[#7657E8]/25" : "text-[#9395A6]"}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                  ))}
                  <span className="mt-auto flex h-9 w-9 items-center justify-center rounded-xl text-[#9395A6]"><Sparkles className="h-4 w-4" /></span>
                </aside>

                <div className="min-w-0 bg-white p-3.5 sm:p-5">
                  {mode === "reader" && (
                    <div className="animate-[readdy-panel-in_.35s_ease-out]">
                      <div className="flex items-center justify-between gap-2">
                        <div><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#999EAF]">Reading room</p><h3 className="mt-1 text-base font-extrabold tracking-tight text-[#111A30] sm:text-lg">A morning in Paris</h3></div>
                        <span className="rounded-full bg-[#F0ECFF] px-2.5 py-1 text-[9px] font-extrabold text-[#684ED4]">FR · A1</span>
                      </div>
                      <div className="mt-5 rounded-2xl border border-[#ECEAF2] bg-[#FEFDFF] p-4 sm:p-5">
                        <div className="flex items-center justify-between"><span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#A0A4B2]">Short passage</span><span className="inline-flex items-center gap-1 text-[9px] font-bold text-[#A0A4B2]"><Clock3 className="h-3 w-3" /> 2 min</span></div>
                        <p className="mt-4 text-[13px] leading-[2.3] text-[#535D73] sm:text-[14px]">
                          Le soleil se lève doucement. Dans la rue, une <span className="rounded-md bg-[#EAE4FF] px-1.5 py-1 font-extrabold text-[#684ED4]">lueur</span> dorée apparaît sur les fenêtres. La ville commence à s’éveiller.
                        </p>
                        <div className="mt-4 flex items-center justify-between border-t border-[#F0EEF5] pt-3">
                          <span className="text-[9px] font-semibold text-[#A0A5B3]">Select a word to explore it</span>
                          <button type="button" onClick={speakFrench} aria-label="Listen to the French passage" className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#7657E8] transition hover:bg-[#E4DCFF]"><Volume2 className="h-4 w-4" /></button>
                        </div>
                      </div>
                      <div className="mt-3 rounded-2xl bg-[#F7F5FF] p-4">
                        <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#7657E8]"><Languages className="h-4 w-4" /></span><div><p className="text-sm font-extrabold text-[#34276F]">lueur</p><p className="text-[10px] text-[#887FA8]">/lɥœʁ/ · noun</p></div></div><button type="button" onClick={() => setSaved(!saved)} className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4DDFB] bg-white px-2.5 py-2 text-[9px] font-extrabold text-[#7657E8] transition hover:border-[#B8A9F3]">{saved ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}{saved ? "Saved" : "Save word"}</button></div>
                        <p className="mt-3 text-[11px] leading-5 text-[#766D96]">A soft, faint light — a glow.</p>
                      </div>
                    </div>
                  )}

                  {mode === "learn" && (
                    <div className="animate-[readdy-panel-in_.35s_ease-out]">
                      <div className="flex items-center justify-between gap-2"><div><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#999EAF]">Your learning path</p><h3 className="mt-1 text-base font-extrabold tracking-tight text-[#111A30] sm:text-lg">French foundations</h3></div><span className="rounded-full bg-[#F0ECFF] px-2.5 py-1 text-[9px] font-extrabold text-[#684ED4]">A1 · UNIT 04</span></div>
                      <div className="mt-5 rounded-2xl bg-[#F7F5FF] p-4 sm:p-5">
                        <div className="flex items-center justify-between"><span className="text-[10px] font-extrabold text-[#6E6590]">Everyday expressions</span><span className="text-[10px] font-extrabold text-[#7657E8]">{completed ? "4 / 4" : "3 / 4"}</span></div>
                        <div className="mt-3 flex gap-1.5">{[1,2,3,4].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n < 4 || completed ? "bg-[#7657E8]" : "bg-[#DED8F2]"}`} />)}</div>
                        <div className="mt-5 flex items-center gap-3 rounded-xl bg-white p-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEEAFE] text-[#7657E8]"><BookOpen className="h-5 w-5" /></span><div className="min-w-0 flex-1"><p className="text-xs font-extrabold text-[#202943]">Make a polite request</p><p className="mt-1 text-[10px] text-[#9298A8]">Vocabulary · 5 questions</p></div><CheckCircle2 className="h-4 w-4 text-[#7657E8]" /></div>
                        <div className="mt-2 flex items-center gap-3 rounded-xl border border-[#E8E3F6] bg-white/70 p-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7657E8] text-white"><Sparkles className="h-5 w-5" /></span><div className="min-w-0 flex-1"><p className="text-xs font-extrabold text-[#202943]">Put it into practice</p><p className="mt-1 text-[10px] text-[#9298A8]">Choose the best response</p></div><span className="rounded-full bg-[#F0ECFF] px-2 py-1 text-[9px] font-extrabold text-[#7657E8]">NEXT</span></div>
                      </div>
                      <button type="button" onClick={() => setCompleted(!completed)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#7657E8] py-3 text-xs font-extrabold text-white shadow-lg shadow-[#7657E8]/20 transition hover:bg-[#6547D5]">{completed ? <><Check className="h-4 w-4" /> Step completed</> : <>Complete this step <ArrowRight className="h-4 w-4" /></>}</button>
                      <p className="mt-3 text-center text-[9px] font-semibold text-[#A0A5B3]">Interactive preview · Progress is illustrative</p>
                    </div>
                  )}

                  {mode === "toefl" && (
                    <div className="animate-[readdy-panel-in_.35s_ease-out]">
                      <div className="flex items-center justify-between gap-2"><div><p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#999EAF]">TOEFL preparation</p><h3 className="mt-1 text-base font-extrabold tracking-tight text-[#111A30] sm:text-lg">Build all four skills</h3></div><span className="rounded-full bg-[#F0ECFF] px-2.5 py-1 text-[9px] font-extrabold text-[#684ED4]">STUDIO</span></div>
                      <div className="mt-5 grid grid-cols-2 gap-2.5">
                        {(["Reading","Listening","Writing","Speaking"] as Skill[]).map((item) => {
                          const SkillIcon = skillCopy[item].icon;
                          const active = item === skill;
                          return <button key={item} type="button" onClick={() => setSkill(item)} aria-pressed={active} className={`flex min-h-[76px] items-center gap-2.5 rounded-xl border p-3 text-left transition ${active ? "border-[#7657E8] bg-[#F3F0FF] shadow-sm" : "border-[#ECEAF2] bg-white hover:border-[#CFC5F8]"}`}><span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${active ? "bg-[#7657E8] text-white" : "bg-[#F4F2F9] text-[#8C83B5]"}`}><SkillIcon className="h-4 w-4" /></span><span className="min-w-0"><span className={`block text-[11px] font-extrabold ${active ? "text-[#4C36A4]" : "text-[#343D53]"}`}>{item}</span><span className="mt-0.5 block text-[9px] text-[#9A9EAD]">{skillCopy[item].time}</span></span></button>;
                        })}
                      </div>
                      <div className="mt-3 rounded-2xl bg-[#F7F5FF] p-4 sm:p-5">
                        <div className="flex items-center justify-between"><span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#8A80B0]">Selected practice</span><span className="text-[9px] font-bold text-[#9A91B8]">{skillCopy[skill].time}</span></div>
                        <p className="mt-2 text-sm font-extrabold text-[#34276F]">{skillCopy[skill].label}</p>
                        <p className="mt-2 text-[11px] leading-5 text-[#766D96]">{skillCopy[skill].prompt}</p>
                        <div className="mt-4 flex items-center justify-between border-t border-[#E9E3F8] pt-3"><span className="text-[9px] font-semibold text-[#968CB4]">Practice preview</span><span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#7657E8]">Explore task <ArrowRight className="h-3 w-3" /></span></div>
                      </div>
                      <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#F8F8FA] px-3 py-2.5"><Sparkles className="h-3.5 w-3.5 text-[#7657E8]" /><span className="text-[9px] font-bold text-[#8C92A2]">Focused practice across the four language skills</span></div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-b-[20px] bg-[#F1EFF7] px-4 py-3 sm:px-5">
                <span className="text-[9px] font-bold text-[#8B8EA0]">A clearer way to keep moving</span>
                <span className="inline-flex items-center gap-1.5 text-[9px] font-extrabold text-[#7657E8]"><span className="h-1.5 w-1.5 rounded-full bg-[#7657E8]" /> {mode === "reader" ? "READ" : mode === "learn" ? "LEARN" : "PREPARE"}</span>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-3 -top-5 hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#171E38] text-[#C1B5FF] shadow-xl sm:flex"><Sparkles className="h-6 w-6" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
