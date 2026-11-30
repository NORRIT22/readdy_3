"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Headphones,
  Mic2,
  PenLine,
  Play,
  RotateCcw,
  Volume2,
} from "lucide-react";

type Skill = "reading" | "listening" | "speaking" | "writing";
type Option = { id: string; text: string; correct: boolean };
type Task = {
  id: string;
  skill: Skill;
  type: string;
  title: string;
  instruction: string;
  passage?: string;
  audioScript?: string;
  question?: string;
  options?: Option[];
  explanation?: string;
  responsePrompt?: string;
  minimumWords?: number;
};

const tasks: Task[] = [
  {
    id: "complete-words-01",
    skill: "reading",
    type: "Complete the Words",
    title: "Reconstruct the missing words",
    instruction: "Read the paragraph and choose the best completion for the missing word.",
    passage: "Urban gardens can improve the quality of life in crowded cities. They provide residents with green spaces, support local biodiversity, and create opportunities for neighbours to work together. Even a small garden can make a meaningful difference.",
    question: "The gardens create opportunities for neighbours to ____ together.",
    options: [
      { id: "a", text: "collaborate", correct: true },
      { id: "b", text: "separate", correct: false },
      { id: "c", text: "compete", correct: false },
      { id: "d", text: "hesitate", correct: false },
    ],
    explanation: "“Collaborate” means to work together toward a shared goal.",
  },
  {
    id: "daily-life-01",
    skill: "reading",
    type: "Read in Daily Life",
    title: "Understand a campus notice",
    instruction: "Read the notice, then identify the action students need to take.",
    passage: "LIBRARY NOTICE — The second-floor study area will close at 6 p.m. on Thursday for maintenance. Students who need a quiet place to work may use Rooms 204–208 on the third floor. Please reserve a room online before arriving.",
    question: "What should a student do before using a room on the third floor?",
    options: [
      { id: "a", text: "Ask a librarian to unlock it.", correct: false },
      { id: "b", text: "Reserve it online.", correct: true },
      { id: "c", text: "Arrive before 6 p.m.", correct: false },
      { id: "d", text: "Move to the second floor.", correct: false },
    ],
    explanation: "The notice explicitly asks students to reserve a room online before arriving.",
  },
  {
    id: "academic-passage-01",
    skill: "reading",
    type: "Read an Academic Passage",
    title: "The role of urban trees",
    instruction: "Read the short academic passage and choose its main idea.",
    passage: "Researchers studying urban heat have found that tree cover can lower local temperatures. Leaves provide shade, while the release of water vapour helps cool the surrounding air. However, the benefits are not distributed equally: neighbourhoods with fewer public resources often have less tree cover. City planners therefore increasingly treat urban planting as both an environmental and a public-health priority.",
    question: "What is the main purpose of the passage?",
    options: [
      { id: "a", text: "To explain how urban trees reduce heat and why their distribution matters.", correct: true },
      { id: "b", text: "To argue that cities should replace all buildings with parks.", correct: false },
      { id: "c", text: "To compare the cost of different types of trees.", correct: false },
      { id: "d", text: "To describe the history of public transport.", correct: false },
    ],
    explanation: "The passage explains the cooling effects of trees and highlights unequal access to tree cover.",
  },
  {
    id: "listening-01",
    skill: "listening",
    type: "Listen to a Conversation",
    title: "A meeting with an academic adviser",
    instruction: "Play the conversation. Listen for the student's main reason for visiting the adviser.",
    audioScript: "Student: Hello, Professor. I am choosing courses for next term, but two required classes are scheduled at the same time. Adviser: Have you checked whether one of them is offered in another section? Student: I have, but the other section is already full. I wanted to ask whether an alternative course would meet the requirement.",
    question: "Why does the student visit the adviser?",
    options: [
      { id: "a", text: "To ask for an extension on an assignment.", correct: false },
      { id: "b", text: "To resolve a scheduling conflict between required courses.", correct: true },
      { id: "c", text: "To complain about a final examination.", correct: false },
      { id: "d", text: "To change the student's major.", correct: false },
    ],
    explanation: "The student explains that two required classes overlap and asks about an alternative.",
  },
  {
    id: "speaking-01",
    skill: "speaking",
    type: "Speaking Practice",
    title: "Describe a useful learning habit",
    instruction: "Prepare a clear response with a main point, a specific example, and a short conclusion. You can use your device's voice typing to dictate your answer.",
    responsePrompt: "Describe one habit that has helped you learn something difficult. Explain how you developed it and why it works for you.",
    minimumWords: 35,
  },
  {
    id: "daily-life-02",
    skill: "reading",
    type: "Read in Daily Life",
    title: "Understand a volunteer email",
    instruction: "Read the message and identify the next step the recipient should take.",
    passage: "Subject: Weekend Science Fair Volunteers. Thank you for signing up to help at Saturday's science fair. All volunteers must attend a 20-minute orientation session. Choose one of the available sessions in the volunteer portal by Wednesday at noon. Your assigned station will be sent after orientation.",
    question: "What must the volunteer do by Wednesday at noon?",
    options: [
      { id: "a", text: "Choose an orientation session.", correct: true },
      { id: "b", text: "Submit a science project.", correct: false },
      { id: "c", text: "Select a station for the fair.", correct: false },
      { id: "d", text: "Send a thank-you message.", correct: false },
    ],
    explanation: "The email asks each volunteer to choose an orientation session in the portal by the stated deadline.",
  },
  {
    id: "academic-passage-02",
    skill: "reading",
    type: "Read an Academic Passage",
    title: "How birds navigate during migration",
    instruction: "Read the passage and identify the relationship between the two navigation methods.",
    passage: "Migrating birds use several sources of information to maintain their direction. During the day, some species use the position of the sun together with an internal sense of time. At night, stars can provide another reference. Birds may also respond to Earth's magnetic field, which offers directional information when visual cues are limited. These systems work together rather than functioning as completely separate tools.",
    question: "What does the passage suggest about birds' navigation systems?",
    options: [
      { id: "a", text: "Birds depend on a single method throughout migration.", correct: false },
      { id: "b", text: "Different sources of information can complement one another.", correct: true },
      { id: "c", text: "Magnetic information is useful only during the day.", correct: false },
      { id: "d", text: "Stars prevent birds from using an internal sense of time.", correct: false },
    ],
    explanation: "The final sentence states that the systems work together, and the examples show how they complement one another.",
  },
  {
    id: "listening-02",
    skill: "listening",
    type: "Listen to an Academic Talk",
    title: "Why coral reefs matter",
    instruction: "Play the short talk and identify the lecturer's main point.",
    audioScript: "Professor: Coral reefs occupy a relatively small part of the ocean, but they support an unusually large variety of marine life. Their complex structures provide shelter and feeding areas for many species. Reefs also help protect some coastlines by reducing the force of incoming waves. Because warming water can damage the organisms that build reefs, conservation efforts are important for both biodiversity and coastal communities.",
    question: "Which statement best expresses the main point of the talk?",
    options: [
      { id: "a", text: "Coral reefs are valuable because they support marine life and help protect coastlines.", correct: true },
      { id: "b", text: "Most marine species live only in deep ocean water.", correct: false },
      { id: "c", text: "Coastal communities cause all damage to coral reefs.", correct: false },
      { id: "d", text: "Coral reefs are too small to affect ocean ecosystems.", correct: false },
    ],
    explanation: "The lecturer highlights two major benefits: supporting biodiversity and reducing wave impact on coastlines.",
  },
  {
    id: "listening-03",
    skill: "listening",
    type: "Listen to a Conversation",
    title: "Finding a research article",
    instruction: "Play the conversation and listen for the solution offered by the librarian.",
    audioScript: "Student: I found a reference to an article for my history paper, but the journal website asks me to pay for it. Librarian: You may be able to access it through the university database. Do you have the journal title? Student: Yes, I have it here. Librarian: Great. Search for the journal in our library catalogue, then sign in with your student account.",
    question: "What does the librarian recommend?",
    options: [
      { id: "a", text: "Buying a subscription to the journal.", correct: false },
      { id: "b", text: "Using the university library catalogue and signing in.", correct: true },
      { id: "c", text: "Changing the topic of the paper.", correct: false },
      { id: "d", text: "Contacting the article's author by phone.", correct: false },
    ],
    explanation: "The librarian recommends accessing the journal through the university database with a student account.",
  },
  {
    id: "speaking-02",
    skill: "speaking",
    type: "Speaking Practice",
    title: "Give and support an opinion",
    instruction: "State your position clearly, give two reasons, and support at least one reason with a concrete example. You can dictate your response with your device keyboard.",
    responsePrompt: "Some universities ask first-year students to live on campus. Do you think this is a good policy? Explain your opinion with reasons and examples.",
    minimumWords: 45,
  },
  {
    id: "writing-02",
    skill: "writing",
    type: "Write an Email",
    title: "Contact an academic adviser",
    instruction: "Write a polite, concise email. Explain the situation, make a specific request, and close appropriately.",
    responsePrompt: "You have a timetable conflict between two required courses. Write an email to your academic adviser explaining the problem and asking for help finding an alternative.",
    minimumWords: 50,
  },
];

const skillInfo: Record<Skill, { label: string; description: string }> = {
  reading: { label: "Reading", description: "Understand meaning, detail, and academic texts." },
  listening: { label: "Listening", description: "Follow conversations and spoken information." },
  speaking: { label: "Speaking", description: "Organise and express ideas clearly." },
  writing: { label: "Writing", description: "Build focused, coherent written responses." },
};

const skillOrder: Skill[] = ["reading", "listening", "speaking", "writing"];
const icons = {
  reading: BookOpen,
  listening: Headphones,
  speaking: Mic2,
  writing: PenLine,
};

const STORAGE_KEY = "readdy-toefl-practice-v1";

export function ToeflAcademy() {
  const [activeSkill, setActiveSkill] = useState<Skill>("reading");
  const [activeTaskId, setActiveTaskId] = useState("complete-words-01");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [draft, setDraft] = useState("");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { drafts?: Record<string, string>; completed?: string[] };
        setDrafts(parsed.drafts ?? {});
        setCompleted(parsed.completed ?? []);
      }
    } catch {
      // A corrupt local practice record should not block the academy.
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ drafts, completed }));
    } catch {
      // The current practice session remains usable if local storage is unavailable.
    }
  }, [drafts, completed, storageReady]);

  const visibleTasks = useMemo(
    () => tasks.filter((task) => task.skill === activeSkill),
    [activeSkill],
  );
  const activeTask = tasks.find((task) => task.id === activeTaskId) ?? visibleTasks[0];
  const objectiveCount = tasks.filter((task) => task.options).length;
  const correctCount = tasks.filter((task) => task.options && completed.includes(task.id)).length;

  const chooseSkill = (skill: Skill) => {
    const nextTask = tasks.find((task) => task.skill === skill);
    setActiveSkill(skill);
    if (nextTask) {
      setActiveTaskId(nextTask.id);
      setDraft(drafts[nextTask.id] ?? "");
    }
    setSelectedOption(null);
    setFeedback(null);
    setSaved(false);
  };

  const chooseTask = (task: Task) => {
    setActiveTaskId(task.id);
    setDraft(drafts[task.id] ?? "");
    setSelectedOption(null);
    setFeedback(null);
    setSaved(false);
  };

  const checkAnswer = () => {
    if (!activeTask?.options || !selectedOption) return;
    const correct = activeTask.options.find((option) => option.id === selectedOption)?.correct;
    setFeedback(correct ? "correct" : "incorrect");
    if (correct && !completed.includes(activeTask.id)) {
      setCompleted((current) => [...current, activeTask.id]);
    }
  };

  const saveDraft = () => {
    if (!activeTask || !activeTask.responsePrompt) return;
    const nextDrafts = { ...drafts, [activeTask.id]: draft };
    setDrafts(nextDrafts);
    setSaved(true);
    if (draft.trim().split(/\s+/).filter(Boolean).length >= (activeTask.minimumWords ?? 1)) {
      setCompleted((current) => current.includes(activeTask.id) ? current : [...current, activeTask.id]);
    }
  };

  const playAudio = () => {
    if (!activeTask?.audioScript || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(activeTask.audioScript);
    utterance.lang = "en-GB";
    utterance.rate = 0.94;
    window.speechSynthesis.speak(utterance);
  };

  const wordCount = draft.trim().split(/\s+/).filter(Boolean).length;
  const progress = Math.round((completed.length / tasks.length) * 100);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-7 overflow-hidden rounded-[28px] border border-[#E5E0EF] bg-[radial-gradient(circle_at_90%_10%,#E9E3FF,transparent_35%),linear-gradient(120deg,#FFFFFF,#F7F5FC)] p-6 shadow-sm dark:border-[#26334A] dark:bg-[radial-gradient(circle_at_90%_10%,#30265D,transparent_35%),linear-gradient(120deg,#111B2F,#0B1222)] sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full border border-[#D9D0FF] bg-white/70 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#6547D5] dark:border-[#493B80] dark:bg-[#171F33] dark:text-[#C7B9FF]">
              TOEFL iBT · 2026 practice
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.055em] text-[#080E21] dark:text-white sm:text-4xl">
              Train with a clear purpose.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#667085] dark:text-[#A7B1C5]">
              Build the four core skills through focused practice. Save your written responses and return to them whenever you need.
            </p>
          </div>
          <div className="min-w-[145px] rounded-2xl border border-[#E5E0EF] bg-white/80 p-4 dark:border-[#26334A] dark:bg-[#111B2F]/80">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground">Practice scale</p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#7657E8]">1.0–6.0</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Band reference</p>
          </div>
        </div>
        <div className="mt-7 max-w-xl">
          <div className="mb-2 flex items-center justify-between text-xs font-bold text-[#465066] dark:text-[#CBD3E2]">
            <span>Your practice activity</span>
            <span>{completed.length}/{tasks.length} activities</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#E9E5F2] dark:bg-[#26334A]" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-[#7657E8] transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-2 text-[10px] text-muted-foreground">
            {correctCount}/{objectiveCount} objective questions correct · Practice tracking only, not an official ETS score.
          </p>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-3">
            <p className="px-2 pb-2 pt-1 text-[10px] font-extrabold uppercase tracking-[0.17em] text-muted-foreground">Choose a skill</p>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {skillOrder.map((skill) => {
                const Icon = icons[skill];
                const active = activeSkill === skill;
                const count = tasks.filter((task) => task.skill === skill && completed.includes(task.id)).length;
                const total = tasks.filter((task) => task.skill === skill).length;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => chooseSkill(skill)}
                    aria-pressed={active}
                    className={`flex min-w-0 items-center gap-3 rounded-xl border p-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7657E8] ${active ? "border-[#BFB2F5] bg-[#F2EFFF] text-[#3D2E83] dark:border-[#493B80] dark:bg-[#2C2454] dark:text-[#E5DDFF]" : "border-transparent bg-background text-foreground hover:border-border hover:bg-accent"}`}
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#7657E8] shadow-sm dark:bg-[#111B2F]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-extrabold">{skillInfo[skill].label}</span>
                      <span className="mt-0.5 block text-[10px] opacity-70">{count}/{total} complete</span>
                    </span>
                    {active && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-muted-foreground">Practice activities</p>
            <div className="mt-3 space-y-1.5">
              {visibleTasks.map((task, index) => {
                const active = task.id === activeTask?.id;
                const done = completed.includes(task.id);
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => chooseTask(task)}
                    aria-current={active ? "step" : undefined}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${active ? "bg-[#F2EFFF] text-[#3D2E83] dark:bg-[#2C2454] dark:text-[#E5DDFF]" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-background text-[10px] font-extrabold">{done ? <Check className="h-3.5 w-3.5" /> : index + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-bold">{task.type}</span>
                      <span className="mt-0.5 block truncate text-[10px] opacity-70">{task.title}</span>
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7657E8]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <section className="min-w-0 rounded-[24px] border border-border bg-card p-5 shadow-sm sm:p-7">
          {activeTask && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-[#F2EFFF] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#6547D5] dark:bg-[#2C2454] dark:text-[#C7B9FF]">
                  {activeTask.type}
                </span>
                {completed.includes(activeTask.id) && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> Completed
                  </span>
                )}
              </div>
              <h2 className="mt-5 text-2xl font-extrabold tracking-[-0.045em] text-foreground">{activeTask.title}</h2>
              <p className="mt-2 text-xs font-bold text-[#7657E8]">{skillInfo[activeSkill].description}</p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{activeTask.instruction}</p>

              {activeTask.passage && (
                <article className="mt-6 rounded-2xl border border-border bg-background p-5 text-sm leading-8 text-foreground sm:p-6">
                  {activeTask.passage}
                </article>
              )}

              {activeTask.audioScript && (
                <div className="mt-6 rounded-2xl border border-[#D9D0FF] bg-[#F7F5FC] p-5 dark:border-[#493B80] dark:bg-[#171F33]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-extrabold text-foreground">Listening passage</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">Listen before answering the question.</p>
                    </div>
                    <button type="button" onClick={playAudio} className="inline-flex items-center gap-2 rounded-xl bg-[#7657E8] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#6547D5]">
                      <Volume2 className="h-4 w-4" /> Play audio <Play className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="mt-3 text-[10px] leading-5 text-muted-foreground">Audio is generated by your browser's English voice. Use headphones for focused practice.</p>
                </div>
              )}

              {activeTask.question && (
                <div className="mt-6">
                  <h3 className="text-base font-extrabold leading-7 text-foreground">{activeTask.question}</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {activeTask.options?.map((option, index) => {
                      const selected = selectedOption === option.id;
                      const revealed = feedback !== null;
                      const correct = option.correct;
                      const stateClass = revealed && correct
                        ? "border-emerald-400 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100"
                        : revealed && selected && !correct
                          ? "border-rose-400 bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-100"
                          : selected
                            ? "border-[#7657E8] bg-[#F2EFFF] text-[#3D2E83] dark:bg-[#2C2454] dark:text-[#E5DDFF]"
                            : "border-border bg-background text-foreground hover:border-[#BFB2F5]";
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => { setSelectedOption(option.id); setFeedback(null); }}
                          disabled={revealed}
                          aria-pressed={selected}
                          className={`flex items-start gap-3 rounded-xl border-2 p-4 text-left text-sm leading-6 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7657E8] disabled:cursor-default ${stateClass}`}
                        >
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-current/20 text-[10px] font-extrabold">{String.fromCharCode(65 + index)}</span>
                          <span className="flex-1">{option.text}</span>
                          {revealed && correct && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {feedback && (
                    <div className={`mt-4 rounded-xl p-4 text-sm leading-6 ${feedback === "correct" ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200" : "bg-rose-50 text-rose-800 dark:bg-rose-950/30 dark:text-rose-200"}`} role="status">
                      <p className="font-extrabold">{feedback === "correct" ? "Correct answer" : "Not quite — review the explanation"}</p>
                      <p className="mt-1">{activeTask.explanation}</p>
                    </div>
                  )}
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={checkAnswer}
                      disabled={!selectedOption || feedback !== null}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#7657E8] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#6547D5] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Check answer <ArrowRight className="h-4 w-4" />
                    </button>
                    {feedback && (
                      <button type="button" onClick={() => { setSelectedOption(null); setFeedback(null); }} className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-xs font-bold text-foreground transition hover:bg-accent">
                        <RotateCcw className="h-4 w-4" /> Try again
                      </button>
                    )}
                  </div>
                </div>
              )}

              {activeTask.responsePrompt && (
                <div className="mt-6">
                  <div className="rounded-2xl bg-background p-5">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#7657E8]">Your prompt</p>
                    <p className="mt-2 text-sm font-semibold leading-7 text-foreground">{activeTask.responsePrompt}</p>
                  </div>
                  <label htmlFor="toefl-response" className="mt-5 block text-xs font-extrabold text-foreground">
                    Your response
                  </label>
                  <textarea
                    id="toefl-response"
                    value={draft}
                    onChange={(event) => { setDraft(event.target.value); setSaved(false); }}
                    placeholder="Write your response here…"
                    rows={8}
                    className="mt-2 w-full resize-y rounded-2xl border border-border bg-background p-4 text-sm leading-7 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-[#9A86F0] focus:ring-2 focus:ring-[#9A86F0]/20"
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted-foreground">
                    <span>{wordCount} words · Suggested minimum {activeTask.minimumWords}</span>
                    <span>{saved ? "Draft saved on this device" : "Your draft stays on this device"}</span>
                  </div>
                  <button
                    type="button"
                    onClick={saveDraft}
                    disabled={wordCount === 0}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#7657E8] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#6547D5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Check className="h-4 w-4" /> Save practice draft
                  </button>
                  {wordCount > 0 && wordCount < (activeTask.minimumWords ?? 1) && (
                    <p className="mt-3 text-[11px] text-amber-700 dark:text-amber-300">
                      Add a little more detail before marking this activity complete.
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </section>
      </div>
      <p className="mt-6 text-center text-[10px] leading-5 text-muted-foreground">
        Original practice material for Readdy. The exercises are for study and self-review; they are not official ETS test questions.
      </p>
    </main>
  );
}
