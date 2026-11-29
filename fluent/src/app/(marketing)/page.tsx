import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, AudioLines, BookOpen, Check, Flame, GraduationCap, Play, Sparkles, Target, TrendingUp } from "lucide-react";
import { ClerkLoaded, ClerkLoading, Show, SignInButton, SignUpButton } from "@clerk/nextjs";

const languages = [
  { flag: "🇫🇷", name: "French", level: "A1 — C2", tone: "bg-violet-100 text-violet-700" },
  { flag: "🇪🇸", name: "Spanish", level: "Coming next", tone: "bg-orange-100 text-orange-700" },
  { flag: "🇯🇵", name: "Japanese", level: "Coming next", tone: "bg-rose-100 text-rose-700" },
];

function AuthActions() {
  return (
    <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
      <ClerkLoading>
        <div className="h-14 w-full animate-pulse rounded-2xl bg-white/10 sm:w-48" />
        <div className="h-14 w-full animate-pulse rounded-2xl border border-white/15 bg-white/5 sm:w-48" />
      </ClerkLoading>
      <ClerkLoaded>
        <Show when="signed-out">
          <SignUpButton mode="modal" forceRedirectUrl="/learn">
            <button className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-[#B8EF79] px-7 text-[15px] font-bold text-[#111A2D] shadow-[0_12px_35px_rgba(184,239,121,.18)] transition hover:-translate-y-0.5 hover:bg-[#C8F59A]">
              Start learning <ArrowUpRight size={18} />
            </button>
          </SignUpButton>
          <SignInButton mode="modal" forceRedirectUrl="/learn">
            <button className="h-14 rounded-2xl border border-white/15 bg-white/[0.06] px-7 text-[15px] font-semibold text-white transition hover:border-white/30 hover:bg-white/10">
              I have an account
            </button>
          </SignInButton>
        </Show>
        <Show when="signed-in">
          <Link href="/learn" className="inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-[#B8EF79] px-7 text-[15px] font-bold text-[#111A2D] transition hover:-translate-y-0.5 hover:bg-[#C8F59A]">
            Continue learning <ArrowUpRight size={18} />
          </Link>
        </Show>
      </ClerkLoaded>
    </div>
  );
}

export default function Home() {
  return (
    <div className="w-full overflow-hidden bg-[#0B1222] text-white">
      <section className="relative isolate mx-auto grid min-h-[690px] max-w-[1320px] items-center gap-14 px-6 pb-24 pt-16 sm:px-10 lg:grid-cols-[1.02fr_.98fr] lg:px-16 lg:pb-28 lg:pt-20">
        <div className="pointer-events-none absolute -left-48 top-12 -z-10 h-[520px] w-[520px] rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-24 -z-10 h-[420px] w-[420px] rounded-full bg-[#B8EF79]/10 blur-[120px]" />
        <div className="max-w-[590px]">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#B8EF79]/20 bg-[#B8EF79]/[0.08] px-4 py-2 text-xs font-semibold tracking-wide text-[#C9F59D]">
            <Sparkles size={14} /> A clearer way to learn languages
          </div>
          <h1 className="text-[clamp(3.1rem,6vw,5.6rem)] font-semibold leading-[1.02] tracking-[-.075em] text-white">
            Make progress.<br />
            <span className="bg-gradient-to-r from-[#C9F59D] via-[#A8E9C2] to-[#B7A5FF] bg-clip-text text-transparent">Feel the difference.</span>
          </h1>
          <p className="mt-7 max-w-[490px] text-base leading-8 text-slate-300 sm:text-lg">
            Build a language habit that lasts. Learn through focused lessons, useful practice and progress you can actually see.
          </p>
          <div className="mt-9">
            <AuthActions />
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#B8EF79]" /> Learn at your pace</span>
            <span className="inline-flex items-center gap-2"><Check size={15} className="text-[#B8EF79]" /> Build a daily streak</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
          <div className="absolute -inset-7 rounded-[42px] bg-gradient-to-br from-violet-500/20 via-transparent to-[#B8EF79]/15 blur-2xl" />
          <div className="relative rounded-[30px] border border-white/10 bg-[#121D32]/90 p-4 shadow-[0_35px_100px_rgba(0,0,0,.42)] backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-400/15 text-xl">🇫🇷</div>
                <div><p className="text-sm font-semibold text-white">French journey</p><p className="mt-0.5 text-xs text-slate-400">Your learning space</p></div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-orange-400/10 px-3 py-1.5 text-xs font-semibold text-orange-300"><Flame size={14} /> 7 day streak</div>
            </div>
            <div className="py-7">
              <div className="flex items-end justify-between"><div><p className="text-xs font-medium uppercase tracking-[.16em] text-slate-400">Your weekly rhythm</p><p className="mt-2 text-3xl font-semibold tracking-tight">Almost there<span className="text-[#B8EF79]">.</span></p></div><span className="text-sm font-semibold text-[#B8EF79]">5 of 7 days</span></div>
              <div className="mt-5 flex h-3 gap-2">{[1,1,1,1,1,0,0].map((v,i)=><div key={i} className={`flex-1 rounded-full ${v ? "bg-[#B8EF79]" : "bg-white/10"}`} />)}</div>
              <div className="mt-3 flex justify-between text-[11px] text-slate-500"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>
            </div>
            <div className="rounded-2xl border border-white/8 bg-[#1A2941] p-4 sm:p-5">
              <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-sm font-semibold"><BookOpen size={16} className="text-violet-300" /> Today’s lesson</div><span className="rounded-full bg-violet-400/10 px-2.5 py-1 text-[10px] font-semibold text-violet-200">8 min</span></div>
              <p className="mt-4 text-lg font-semibold">Everyday conversations</p><p className="mt-1 text-sm text-slate-400">Useful phrases for real situations.</p>
              <div className="mt-5 flex items-center justify-between"><div className="flex -space-x-2"><span className="h-7 w-7 rounded-full border-2 border-[#1A2941] bg-violet-300" /><span className="h-7 w-7 rounded-full border-2 border-[#1A2941] bg-[#B8EF79]" /><span className="h-7 w-7 rounded-full border-2 border-[#1A2941] bg-orange-300" /></div><span className="text-xs text-slate-400">Listening · Vocabulary · Speaking</span></div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/8 bg-white/[0.035] p-4"><div className="flex items-center gap-2 text-xs text-slate-400"><Target size={14} /> Daily goal</div><p className="mt-3 text-2xl font-semibold">18<span className="ml-1 text-sm font-medium text-slate-500">/ 20 min</span></p><div className="mt-3 h-1.5 rounded-full bg-white/10"><div className="h-full w-[90%] rounded-full bg-[#B8EF79]" /></div></div>
              <div className="rounded-2xl border border-white/8 bg-white/[0.035] p-4"><div className="flex items-center gap-2 text-xs text-slate-400"><TrendingUp size={14} /> Progress</div><p className="mt-3 text-2xl font-semibold">A2<span className="ml-2 text-xs font-medium text-[#B8EF79]">Growing</span></p><p className="mt-2 text-[11px] text-slate-500">One step at a time.</p></div>
            </div>
            <div className="absolute -right-4 top-[38%] hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#202E45] px-4 py-3 shadow-xl sm:flex"><AudioLines size={18} className="text-[#B8EF79]" /><span className="text-xs font-semibold">Listen. Repeat. Improve.</span></div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.08] bg-[#0E192B] px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1180px]">
          <div className="mx-auto max-w-xl text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#B8EF79]">Built around real progress</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.045em] sm:text-4xl">A little every day adds up.</h2><p className="mt-4 leading-7 text-slate-400">Everything you need to turn practice into a habit — without the noise.</p></div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/8 bg-white/[0.035] p-7"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200"><GraduationCap size={22}/></div><h3 className="mt-6 text-lg font-semibold">Learn with direction</h3><p className="mt-2 text-sm leading-6 text-slate-400">Structured lessons help you know what to learn next and why it matters.</p></div>
            <div className="rounded-3xl border border-white/8 bg-white/[0.035] p-7"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B8EF79]/10 text-[#B8EF79]"><AudioLines size={22}/></div><h3 className="mt-6 text-lg font-semibold">Practise with purpose</h3><p className="mt-2 text-sm leading-6 text-slate-400">Train vocabulary, listening and understanding through active practice.</p></div>
            <div className="rounded-3xl border border-white/8 bg-white/[0.035] p-7"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/10 text-sky-200"><TrendingUp size={22}/></div><h3 className="mt-6 text-lg font-semibold">See your momentum</h3><p className="mt-2 text-sm leading-6 text-slate-400">Keep your streak alive and make every session count toward a bigger goal.</p></div>
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-8 px-6 py-16 text-center sm:px-10 md:flex-row md:text-left lg:px-16">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#B8EF79]">Your next chapter starts here</p><h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Ready when you are.</h2></div>
        <AuthActions />
      </section>
      <div className="border-t border-white/[0.08] px-6 py-6 text-center text-xs text-slate-500">© {new Date().getFullYear()} Readdy. Made for curious minds.</div>
    </div>
  );
}
