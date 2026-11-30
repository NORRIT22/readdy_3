import Image from "next/image";
import Link from "next/link";
import { ProductShowcase } from "./product-showcase";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BookOpenText,
  Check,
  ChevronRight,
  Clock3,
  Flame,
  Headphones,
  Languages,
  LibraryBig,
  Sparkles,
  Target,
  TrendingUp,
  Volume2,
  WandSparkles,
} from "lucide-react";
import {
  ClerkLoaded,
  ClerkLoading,
  Show,
  SignInButton,
  SignUpButton,
} from "@clerk/nextjs";

const features = [
  {
    icon: BookOpenText,
    index: "01",
    title: "Read with context",
    description:
      "Bring your documents and passages into a calmer reading space. Explore words without losing the meaning of the sentence around them.",
    tag: "A reader that teaches",
  },
  {
    icon: Languages,
    index: "02",
    title: "Learn in clear steps",
    description:
      "Follow structured learning paths, practise one idea at a time, and build a foundation that feels manageable every day.",
    tag: "A path, not a pile",
  },
  {
    icon: TrendingUp,
    index: "03",
    title: "See your progress",
    description:
      "Small sessions add up. Keep your momentum visible with goals, completed lessons, and a rhythm you can actually maintain.",
    tag: "Progress with purpose",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose your next step",
    body: "Open a learning path that matches your level and focus on one useful skill at a time.",
    icon: Target,
  },
  {
    number: "02",
    title: "Practise with intention",
    body: "Answer, listen, recall, and revisit. Make every short session active instead of passive.",
    icon: AudioLines,
  },
  {
    number: "03",
    title: "Take it into real reading",
    body: "Meet the language in context, save what matters, and return with a little more confidence.",
    icon: LibraryBig,
  },
];

export default function Home() {
  return (
    <div className="w-full overflow-hidden">
      <section className="relative isolate w-full overflow-hidden bg-[#F7F6FC] dark:bg-[#0B1222]">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-48 h-[560px] w-[560px] rounded-full bg-[#C9BEFF]/45 blur-[100px] dark:bg-[#7657E8]/20" />
          <div className="absolute -bottom-64 left-[18%] h-[440px] w-[440px] rounded-full bg-[#E8E3FF] blur-[100px] dark:bg-[#31235F]/35" />
          <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(8,14,33,.11)_1px,transparent_1px),linear-gradient(90deg,rgba(8,14,33,.11)_1px,transparent_1px)] [background-size:48px_48px] dark:opacity-[0.12] dark:[background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)]" />
        </div>

        <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8 lg:pb-28 lg:pt-20">
          <div className="relative z-10 max-w-[600px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DED8F8] bg-white/75 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#6149C7] shadow-sm backdrop-blur dark:border-[#493B80] dark:bg-[#151E33]/80 dark:text-[#C8BCFF]">
              <Sparkles className="h-3.5 w-3.5" />
              A more thoughtful way to learn
            </div>

            <h1 className="max-w-[650px] text-[clamp(3.3rem,6.4vw,5.8rem)] font-extrabold leading-[0.98] tracking-[-0.075em] text-[#080E21] dark:text-white">
              Make every
              <span className="block">new word</span>
              <span className="relative inline-block text-[#7657E8]">
                move you forward.
                <svg className="absolute -bottom-3 left-0 h-4 w-full text-[#A896F7]" viewBox="0 0 440 18" fill="none" aria-hidden="true">
                  <path d="M3 13C104 2 267 1 437 10" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="mt-8 max-w-[510px] text-[17px] leading-8 text-[#586176] dark:text-[#A7B1C5] sm:text-lg">
              Learn with a clear path. Read with more understanding. Build a language habit that grows with you — one focused session at a time.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ClerkLoading>
                <div className="h-14 w-52 animate-pulse rounded-2xl bg-[#E4DFFD] dark:bg-[#2C2454]" />
              </ClerkLoading>
              <ClerkLoaded>
                <Show when="signed-out">
                  <SignUpButton mode="modal" forceRedirectUrl="/learn">
                    <button className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-[#7657E8] px-7 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(118,87,232,.28)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#6547D5] hover:shadow-[0_18px_36px_rgba(118,87,232,.34)]">
                      Start learning
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </SignUpButton>
                  <SignInButton mode="modal" forceRedirectUrl="/learn">
                    <button className="inline-flex h-14 items-center justify-center rounded-2xl border border-[#DCD7EA] bg-white/70 px-7 text-sm font-bold text-[#242B3D] transition hover:border-[#B8A9F3] hover:bg-white dark:border-[#34405A] dark:bg-[#111B2F]/70 dark:text-white dark:hover:bg-[#18243A]">
                      I already have an account
                    </button>
                  </SignInButton>
                </Show>
                <Show when="signed-in">
                  <Link href="/learn" className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-[#7657E8] px-7 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(118,87,232,.28)] transition hover:-translate-y-0.5 hover:bg-[#6547D5]">
                    Continue learning
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Show>
              </ClerkLoaded>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#747D91] dark:text-[#8E9AB1]">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#7657E8]" /> Learn at your own pace</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#7657E8]" /> Reading + practice</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:pl-3">
            <div className="absolute -inset-6 rounded-[42px] bg-gradient-to-br from-[#DAD2FF] via-[#F2EFFF] to-[#E6EAFB] blur-2xl dark:from-[#35256B]/60 dark:via-[#1C2544]/60 dark:to-[#18243A]/60" />
            <div className="absolute -right-5 top-12 z-20 hidden rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl shadow-[#20234A]/10 backdrop-blur sm:block dark:border-[#34405A] dark:bg-[#111B2F]/95">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EEEAFE] text-[#7657E8] dark:bg-[#2C2454]"><Flame className="h-4 w-4" /></span>
                <span><span className="block text-[10px] font-bold uppercase tracking-wider text-[#858CA0]">Your rhythm</span><span className="block text-sm font-extrabold text-[#080E21] dark:text-white">One day at a time</span></span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 z-20 hidden rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-xl shadow-[#20234A]/10 backdrop-blur sm:block dark:border-[#34405A] dark:bg-[#111B2F]/95">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F1EDFF] text-[#7657E8] dark:bg-[#2C2454]"><Volume2 className="h-4 w-4" /></span>
                <span><span className="block text-[10px] font-bold uppercase tracking-wider text-[#858CA0]">Learn in context</span><span className="block text-sm font-extrabold text-[#080E21] dark:text-white">Listen · read · remember</span></span>
              </div>
            </div>

            <div className="relative rounded-[30px] border border-white/90 bg-white/85 p-2.5 shadow-[0_32px_90px_rgba(34,28,83,.18)] backdrop-blur-xl dark:border-[#34405A] dark:bg-[#101A2D]/95 sm:rounded-[34px] sm:p-3">
              <div className="flex items-center justify-between border-b border-[#ECEAF2] px-3 pb-3 pt-2 dark:border-[#29364D] sm:px-4">
                <div className="flex items-center gap-2.5">
                  <Image src="/logo.svg" width={30} height={30} alt="Readdy" />
                  <div><div className="text-[13px] font-extrabold tracking-tight text-[#080E21] dark:text-white">Readdy</div><div className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#969CAF]">Your learning space</div></div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#C9C6D4]" /><span className="h-2 w-2 rounded-full bg-[#C9C6D4]" /><span className="h-2 w-2 rounded-full bg-[#C9C6D4]" />
                </div>
              </div>

              <div className="grid grid-cols-[58px_1fr] gap-2.5 p-2 sm:grid-cols-[76px_1fr] sm:gap-3 sm:p-3">
                <aside className="flex flex-col items-center gap-4 rounded-2xl bg-[#F7F6FB] py-4 dark:bg-[#172238]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7657E8] text-white shadow-md shadow-[#7657E8]/25"><BookOpenText className="h-4 w-4" /></div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl text-[#8B91A4]"><Languages className="h-4 w-4" /></div>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl text-[#8B91A4]"><Headphones className="h-4 w-4" /></div>
                  <div className="mt-auto flex h-9 w-9 items-center justify-center rounded-xl text-[#8B91A4]"><Target className="h-4 w-4" /></div>
                </aside>

                <div className="min-w-0 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div><p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#9A9FB0]">Reading room</p><p className="mt-0.5 text-xs font-extrabold text-[#182035] dark:text-white sm:text-sm">A little French, every day.</p></div>
                    <span className="rounded-full bg-[#F0ECFF] px-2.5 py-1 text-[9px] font-extrabold text-[#684ED4] dark:bg-[#2C2454] dark:text-[#D7CEFF]">A1 · Beginner</span>
                  </div>

                  <div className="rounded-2xl border border-[#ECEAF2] bg-white p-3.5 dark:border-[#2A3850] dark:bg-[#111B2F] sm:p-5">
                    <div className="flex items-center justify-between"><span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#9A9FB0]">A short reading</span><span className="inline-flex items-center gap-1 text-[9px] font-bold text-[#9A9FB0]"><Clock3 className="h-3 w-3" /> 2 min</span></div>
                    <h3 className="mt-3 text-[17px] font-extrabold tracking-tight text-[#111A30] dark:text-white sm:text-[21px]">Le matin en ville</h3>
                    <p className="mt-3 text-[11px] leading-[2.1] text-[#626C80] dark:text-[#AAB4C7] sm:text-[13px]">
                      Le soleil se lève doucement. Dans la rue, une
                      <span className="mx-1 rounded-md bg-[#EAE4FF] px-1.5 py-0.5 font-bold text-[#684ED4] dark:bg-[#3A2D6D] dark:text-[#E0D9FF]">lueur</span>
                      dorée apparaît sur les fenêtres. La ville commence à s’éveiller.
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#F0EEF5] pt-3 dark:border-[#29364D]">
                      <span className="text-[9px] font-semibold text-[#A0A5B3]">Tap a word to explore it</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F2EEFF] text-[#7657E8] dark:bg-[#2C2454]"><Volume2 className="h-3.5 w-3.5" /></span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl bg-[#F7F5FF] p-3 dark:bg-[#1B2540]">
                      <div className="flex items-center gap-1.5 text-[#8D82BB]"><WandSparkles className="h-3.5 w-3.5" /><span className="text-[9px] font-extrabold uppercase tracking-wider">In context</span></div>
                      <p className="mt-2 text-sm font-extrabold text-[#33266E] dark:text-[#E2DBFF]">lueur</p>
                      <p className="mt-0.5 text-[10px] text-[#8177A8] dark:text-[#B8AFE0]">a soft glow</p>
                    </div>
                    <div className="rounded-2xl bg-[#F6F7FA] p-3 dark:bg-[#1B263A]">
                      <div className="flex items-center gap-1.5 text-[#8992A5]"><Check className="h-3.5 w-3.5" /><span className="text-[9px] font-extrabold uppercase tracking-wider">Your progress</span></div>
                      <p className="mt-2 text-sm font-extrabold text-[#182035] dark:text-white">Lesson 04</p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#E4E5EC] dark:bg-[#34405A]"><div className="h-full w-[68%] rounded-full bg-[#7657E8]" /></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-b-[22px] bg-[#F9F8FC] px-4 py-3 dark:bg-[#172238] sm:px-5">
                <span className="text-[9px] font-bold text-[#8D93A5]">A focused space for steady progress</span>
                <span className="inline-flex items-center gap-1 text-[9px] font-extrabold text-[#7657E8]">Made for your momentum <ArrowRight className="h-3 w-3" /></span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E9E5F4] bg-white/55 dark:border-[#26334A] dark:bg-[#0D1729]/70">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-4 px-5 py-5 sm:grid-cols-3 sm:px-8">
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEEAFE] text-[#7657E8] dark:bg-[#2C2454]"><BookOpenText className="h-4 w-4" /></span><span className="text-xs font-bold text-[#555F75] dark:text-[#C0C8D7]">Reading that builds understanding</span></div>
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEEAFE] text-[#7657E8] dark:bg-[#2C2454]"><Target className="h-4 w-4" /></span><span className="text-xs font-bold text-[#555F75] dark:text-[#C0C8D7]">Learning paths with clear direction</span></div>
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEEAFE] text-[#7657E8] dark:bg-[#2C2454]"><TrendingUp className="h-4 w-4" /></span><span className="text-xs font-bold text-[#555F75] dark:text-[#C0C8D7]">Progress you can come back to</span></div>
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section id="experience" className="w-full bg-white py-24 dark:bg-[#0B1222] sm:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="mx-auto max-w-[690px] text-center">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#7657E8]"><span className="h-1.5 w-1.5 rounded-full bg-[#7657E8]" /> The Readdy experience</span>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-0.055em] text-[#080E21] dark:text-white sm:text-5xl">Not another pile of lessons.</h2>
            <p className="mt-5 text-base leading-8 text-[#687187] dark:text-[#A7B1C5]">A connected learning space where structured practice and real reading support each other — so what you study becomes easier to recognise and use.</p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.index} className="group relative overflow-hidden rounded-[26px] border border-[#E9E6F1] bg-[#FBFAFE] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#CFC5F8] hover:bg-white hover:shadow-[0_22px_55px_rgba(45,35,100,.09)] dark:border-[#26334A] dark:bg-[#111B2F] dark:hover:border-[#57488A] dark:hover:bg-[#142039]">
                  <div className="flex items-center justify-between"><span className="text-[11px] font-extrabold tracking-[0.18em] text-[#A4A8B7]">{item.index}</span><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEEAFE] text-[#7657E8] transition duration-300 group-hover:scale-105 group-hover:bg-[#7657E8] group-hover:text-white dark:bg-[#2C2454]"><Icon className="h-5 w-5" /></span></div>
                  <h3 className="mt-9 text-xl font-extrabold tracking-tight text-[#111A30] dark:text-white">{item.title}</h3>
                  <p className="mt-3 min-h-[104px] text-sm leading-7 text-[#6C7488] dark:text-[#A7B1C5]">{item.description}</p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#ECEAF2] pt-5 dark:border-[#29364D]"><span className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#7657E8]">{item.tag}</span><ArrowUpRight className="h-4 w-4 text-[#AAA2C8] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7657E8]" /></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="relative w-full overflow-hidden bg-[#080E21] py-24 text-white sm:py-28">
        <div className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-[#7657E8]/25 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-64 left-[-5%] h-[460px] w-[460px] rounded-full bg-[#4532A5]/25 blur-[110px]" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B7A9F5]"><Sparkles className="h-3.5 w-3.5" /> A simple learning loop</span>
              <h2 className="mt-5 max-w-[470px] text-4xl font-extrabold leading-[1.08] tracking-[-0.055em] sm:text-5xl">A little practice. A lasting difference.</h2>
            </div>
            <p className="max-w-[520px] text-base leading-8 text-[#A5AEC2] lg:justify-self-end">You do not need a perfect schedule. You need a next step that is clear enough to begin — and useful enough to return to.</p>
          </div>
          <div className="mt-14 grid gap-3 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="rounded-[24px] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm transition hover:border-[#8F7AF0]/60 hover:bg-white/[0.075]">
                  <div className="flex items-center justify-between"><span className="text-xs font-extrabold tracking-[0.2em] text-[#A99AF0]">{step.number}</span><Icon className="h-5 w-5 text-[#9C8AF0]" /></div>
                  <h3 className="mt-10 text-lg font-extrabold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#A5AEC2]">{step.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="momentum" className="w-full bg-[#F7F6FC] py-24 dark:bg-[#0D1729] sm:py-28">
        <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#7657E8]">Built for real life</span>
            <h2 className="mt-5 max-w-[540px] text-4xl font-extrabold leading-[1.08] tracking-[-0.055em] text-[#080E21] dark:text-white sm:text-5xl">Consistency should feel encouraging, not exhausting.</h2>
            <p className="mt-6 max-w-[500px] text-base leading-8 text-[#687187] dark:text-[#A7B1C5]">Readdy gives your learning a home. Pick up where you left off, focus on a manageable next step, and let your progress build over time.</p>
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8E2FF] text-[#7657E8] dark:bg-[#2C2454]"><Check className="h-3.5 w-3.5" /></span><div><p className="text-sm font-extrabold text-[#172039] dark:text-white">A clear next step</p><p className="mt-1 text-sm leading-6 text-[#737C90] dark:text-[#9DA9BF]">Spend less time wondering what to study next.</p></div></div>
              <div className="flex items-start gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8E2FF] text-[#7657E8] dark:bg-[#2C2454]"><Check className="h-3.5 w-3.5" /></span><div><p className="text-sm font-extrabold text-[#172039] dark:text-white">A pace you can keep</p><p className="mt-1 text-sm leading-6 text-[#737C90] dark:text-[#9DA9BF]">Make room for short, focused sessions.</p></div></div>
              <div className="flex items-start gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E8E2FF] text-[#7657E8] dark:bg-[#2C2454]"><Check className="h-3.5 w-3.5" /></span><div><p className="text-sm font-extrabold text-[#172039] dark:text-white">A reason to return</p><p className="mt-1 text-sm leading-6 text-[#737C90] dark:text-[#9DA9BF]">Keep your learning connected from one session to the next.</p></div></div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute -inset-4 rounded-[34px] bg-gradient-to-br from-[#DCD4FF] to-[#ECEBFA] blur-xl dark:from-[#35256B]/50 dark:to-[#1A2742]/60" />
            <div className="relative rounded-[28px] border border-white bg-white p-6 shadow-[0_28px_70px_rgba(33,25,80,.12)] dark:border-[#34405A] dark:bg-[#111B2F] sm:p-8">
              <div className="flex items-center justify-between"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#959BAD]">Your learning space</p><p className="mt-1 text-lg font-extrabold tracking-tight text-[#101A30] dark:text-white">Keep the momentum</p></div><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEEAFE] text-[#7657E8] dark:bg-[#2C2454]"><TrendingUp className="h-5 w-5" /></span></div>
              <div className="mt-8 rounded-2xl bg-[#F7F5FF] p-5 dark:bg-[#1B2540]">
                <div className="flex items-center justify-between"><span className="text-xs font-bold text-[#70668E] dark:text-[#C0B8E9]">Learning path</span><span className="rounded-full bg-white px-2.5 py-1 text-[9px] font-extrabold text-[#7657E8] dark:bg-[#2C2454] dark:text-[#D7CEFF]">IN PROGRESS</span></div>
                <p className="mt-3 text-xl font-extrabold tracking-tight text-[#171D34] dark:text-white">French foundations</p>
                <p className="mt-1 text-xs text-[#8B829F] dark:text-[#AFA6D2]">Build confidence, one lesson at a time.</p>
                <div className="mt-5 flex items-center justify-between text-[10px] font-bold text-[#8A819F] dark:text-[#AEA6CC]"><span>Learning journey</span><span>Keep going</span></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E4DFFA] dark:bg-[#392F61]"><div className="h-full w-[62%] rounded-full bg-gradient-to-r from-[#7657E8] to-[#A18AF8]" /></div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#ECEAF2] p-4 dark:border-[#2A3850]"><div className="flex items-center gap-2 text-[#8D83B5]"><Clock3 className="h-4 w-4" /><span className="text-[10px] font-extrabold uppercase tracking-wider">Next session</span></div><p className="mt-3 text-sm font-extrabold text-[#172039] dark:text-white">One small step</p><p className="mt-1 text-[10px] text-[#9399A9]">Start when it suits you</p></div>
                <div className="rounded-2xl border border-[#ECEAF2] p-4 dark:border-[#2A3850]"><div className="flex items-center gap-2 text-[#8D83B5]"><Flame className="h-4 w-4" /><span className="text-[10px] font-extrabold uppercase tracking-wider">Your rhythm</span></div><p className="mt-3 text-sm font-extrabold text-[#172039] dark:text-white">Keep showing up</p><p className="mt-1 text-[10px] text-[#9399A9]">Every session counts</p></div>
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#F7F6FA] px-4 py-3 dark:bg-[#18243A]"><Sparkles className="h-4 w-4 text-[#7657E8]" /><span className="text-[10px] font-bold text-[#727B90] dark:text-[#AAB4C7]">Your pace. Your path. Your progress.</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-5 py-20 dark:bg-[#0B1222] sm:px-8 sm:py-24">
        <div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[32px] bg-[#7657E8] px-7 py-14 text-center text-white shadow-[0_24px_70px_rgba(91,68,193,.23)] sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-36 h-[330px] w-[330px] rounded-full border border-white/15" />
          <div className="pointer-events-none absolute -bottom-52 -right-20 h-[430px] w-[430px] rounded-full border border-white/15" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.18),transparent_55%)]" />
          <div className="relative mx-auto max-w-[700px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em]"><Sparkles className="h-3.5 w-3.5" /> Your next chapter starts here</span>
            <h2 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-[-0.055em] sm:text-6xl">Make space for the language you want to live.</h2>
            <p className="mx-auto mt-5 max-w-[520px] text-sm leading-7 text-white/80 sm:text-base">Start with one lesson. Bring your curiosity. Let the progress take shape.</p>
            <div className="mt-8 flex justify-center">
              <ClerkLoaded>
                <Show when="signed-out">
                  <SignUpButton mode="modal" forceRedirectUrl="/learn">
                    <button className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-white px-7 text-sm font-extrabold text-[#5D43C2] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F6F3FF]">Get started with Readdy <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></button>
                  </SignUpButton>
                </Show>
                <Show when="signed-in">
                  <Link href="/learn" className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-white px-7 text-sm font-extrabold text-[#5D43C2] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#F6F3FF]">Go to your learning space <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                </Show>
              </ClerkLoaded>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
