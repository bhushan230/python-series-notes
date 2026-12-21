import { useEffect, useMemo, useRef, useState } from "react";
import {
  Code2, Search, Copy, Check, ChevronLeft, ChevronRight, Sparkles, Bot, BookOpen,
  Download, Box, Shapes, TerminalSquare, Calculator, GitBranch, Repeat, List,
  Layers, Hash, Sigma, Filter, Package, FileText, ShieldAlert, Crown, Table,
  RefreshCw, Lightbulb, Target, Eye, Lock, Printer, Flame, Clock3, MessageCircle,
  AlertTriangle, CheckCircle2,
} from "lucide-react";
import { NOTES, DAY_META } from "./data/notes.js";

const ICONS = {
  installation: Download, basics: Sparkles, variables: Box, datatypes: Shapes,
  "input-output": TerminalSquare, operators: Calculator, conditions: GitBranch,
  loops: Repeat, lists: List, dictionaries: BookOpen, strings: Type, tuples: Layers,
  sets: Hash, listcomp: List, functions: Code2, lambda: Sigma, mapfilter: Filter,
  modules: Package, filehandling: FileText, errorhandling: ShieldAlert, oop: Box,
  inheritance: GitBranch, oopadvanced: Crown, libraries: Table, revision: RefreshCw,
  Type: null,
};
import { Type } from "lucide-react";
ICONS.strings = Type;

const SECTIONS = [
  { id: "matlab", num: "01", label: "Samjho", title: "Topic Ka Matlab" },
  { id: "small-concepts", num: "02", label: "Chhote Tukde", title: "Small Concepts" },
  { id: "syntax", num: "03", label: "Structure", title: "Syntax" },
  { id: "code-example", num: "04", label: "Code Chalao", title: "Code Example + Output" },
  { id: "real-life", num: "05", label: "Board Par Samjhao", title: "Real-Life Example" },
  { id: "common-mistakes", num: "06", label: "Galtiyon Se Bacho", title: "Common Mistakes" },
  { id: "sawal-jawab", num: "07", label: "Students Se Poochho", title: "3 Sawal — Jawab Ke Saath" },
  { id: "problems", num: "08", label: "Solve Karo", title: "Problems" },
  { id: "interview-tip", num: "09", label: "Interview", title: "Interview Tip" },
  { id: "teacher-script", num: "10", label: "Live Mein Bolo", title: "Teacher Script" },
];

function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0616] print:hidden">
      <div className="aurora-blob animate-drift-a -top-32 left-[8%] h-96 w-96 bg-purple-600/50" />
      <div className="aurora-blob animate-drift-b top-[30%] right-[-6%] h-[28rem] w-[28rem] bg-fuchsia-600/45" />
      <div className="aurora-blob animate-drift-a bottom-[-10%] left-[25%] h-80 w-80 bg-pink-600/40" />
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,black,transparent)]" />
    </div>
  );
}

function TopicIcon({ id, className = "h-5 w-5" }) {
  const Icon = ICONS[id] || BookOpen;
  return <Icon className={className} aria-hidden="true" />;
}

function SectionHeading({ num, label, title }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-mono rounded-lg bg-fuchsia-500/20 px-2 py-1 text-[11px] font-bold text-fuchsia-200 ring-1 ring-fuchsia-400/40">{num}</span>
      <h2 className="font-display text-2xl font-bold tracking-tight text-white">{title}</h2>
      <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-300">{label}</span>
    </div>
  );
}

/* ================= Day notes article ================= */

function DayArticle({ note, noteIndex, allNotes, setActiveId, textScale }) {
  const [copied, setCopied] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [copiedSolved, setCopiedSolved] = useState(false);
  const [openHints, setOpenHints] = useState(new Set());
  const [openSols, setOpenSols] = useState(new Set());
  const [openAnswers, setOpenAnswers] = useState(new Set());
  const [tocActive, setTocActive] = useState("matlab");
  const NoteIcon = ICONS[note.id] || BookOpen;
  const dayNotes = allNotes.filter((n) => n.day === note.day);
  const topicInDay = dayNotes.findIndex((n) => n.id === note.id) + 1;
  const prevNote = allNotes[noteIndex - 1];
  const nextNote = allNotes[noteIndex + 1];
  const readSize = [17, 19, 22][textScale] || 19;

  useEffect(() => {
    setCopied(false);
    setCopiedScript(false);
    setCopiedSolved(false);
    setOpenHints(new Set());
    setOpenSols(new Set());
    setOpenAnswers(new Set());
    setTocActive("matlab");
  }, [note.id]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { for (const e of entries) if (e.isIntersecting) setTocActive(e.target.id); },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [note.id]);

  async function copyScript() {
    try {
      const text = `${note.title} — Teacher Script (Live Class)\n\n` + (note.script || []).map((s, i) => `STEP ${i + 1}: ${s.label}\n${s.text}`).join("\n\n");
      await navigator.clipboard.writeText(text);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      setCopiedScript(false);
    }
  }

  async function copySolved() {
    try {
      await navigator.clipboard.writeText(note.problems?.solved?.code || "");
      setCopiedSolved(true);
      setTimeout(() => setCopiedSolved(false), 1800);
    } catch {
      setCopiedSolved(false);
    }
  }

  function toggleSet(setter, key) {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(note.codeExample);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function toggleAnswer(i) {
    setOpenAnswers((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_215px]">
      <article key={note.id} className="glass-card animate-fade-up min-w-0 max-w-full rounded-[2rem] p-5 [overflow-wrap:anywhere] sm:p-8" style={{ fontSize: `${readSize}px` }}>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-black uppercase tracking-widest text-purple-300/70">
          <span>Python Series Notes</span>
          <span aria-hidden="true">/</span>
          <span className="text-fuchsia-300">Day {note.day} · Topic {topicInDay} of {dayNotes.length}</span>
        </p>

        <div className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display flex items-center gap-3 text-3xl font-bold tracking-tight text-white sm:text-[2.6rem] sm:leading-[1.1]">
              <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500 p-3 text-white shadow-lg shadow-fuchsia-500/40"><NoteIcon className="h-6 w-6" /></span>
              {note.title}
            </h1>
            <p className="mt-2 text-[0.95em] font-semibold text-fuchsia-300 sm:ml-[64px]">{note.tagline}</p>
              {note.docsUrl && (
                <a href={note.docsUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-fuchsia-200 ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20 sm:ml-[64px] print:hidden">
                  Official Python Docs par padho ↗
                </a>
              )}
              {note.gfgUrl && (
                <a href={note.gfgUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-bold text-emerald-100 ring-1 ring-emerald-300/30 backdrop-blur transition hover:bg-emerald-400/25 sm:ml-2 print:hidden">
                  GeeksforGeeks Python par padho ↗
                </a>
              )}
          </div>
          <div className="flex items-center gap-2 print:hidden">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-purple-100 ring-1 ring-white/20"><Clock3 className="h-3.5 w-3.5" /> ~{note.minutes} min</span>
            <button onClick={() => window.print()} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-purple-100 ring-1 ring-white/20 transition hover:bg-white/20" title="Print / save as PDF">
              <Printer className="h-3.5 w-3.5" /> Print
            </button>
          </div>
        </div>

        <section id="matlab" className="mt-9 scroll-mt-28">
          <SectionHeading num="01" label="Samjho" title="Topic Ka Matlab" />
          <div className="mt-3.5 space-y-3.5">
            {(note.meaning || []).map((p, i) => (
              <p key={i} className="leading-[1.85] text-purple-50/90" style={{ fontSize: "1em" }}>{p}</p>
            ))}
          </div>
        </section>

        {(note.concepts || []).length > 0 && (
          <section id="small-concepts" className="mt-10 scroll-mt-28">
            <SectionHeading num="02" label="Chhote Tukde" title="Small Concepts" />
            <p className="mt-2 text-[0.9em] text-purple-200/70">Topic ko chhote-chhote hisson mein samjho — ek concept, ek saans!</p>
            <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
              {(note.concepts || []).map((c, i) => (
                <div key={i} className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-300/50 hover:shadow-lg hover:shadow-fuchsia-500/20">
                  <p className="flex items-center gap-2 font-bold text-white">
                    <span className="font-mono shrink-0 rounded-lg bg-fuchsia-500/25 px-2 py-0.5 text-[11px] font-black text-fuchsia-100 ring-1 ring-fuchsia-300/40">{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ fontSize: "0.95em" }}>{c.t}</span>
                  </p>
                  <p className="mt-2 whitespace-pre-line leading-[1.8] text-purple-100/85" style={{ fontSize: "0.92em" }}>{c.b}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section id="syntax" className="mt-11 scroll-mt-28">
          <SectionHeading num="03" label="Structure" title="Syntax" />
          <pre className="mt-3.5 overflow-x-auto rounded-2xl border border-fuchsia-400/30 border-l-4 border-l-fuchsia-400 bg-fuchsia-500/10 p-4 font-mono text-[0.85em] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere] text-fuchsia-50 sm:text-[0.92em] shadow-[0_0_35px_-12px_rgba(217,70,239,0.5)]">{note.syntax}</pre>
          {(note.methodsDetail || []).length > 0 && (
            <div className="mt-4">
              <p className="text-[0.85em] font-black uppercase tracking-widest text-fuchsia-300">Methods & Tarike — Detail Mein</p>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                {(note.methodsDetail || []).map((m, i) => (
                  <div key={i} className="rounded-2xl border border-white/15 bg-white/[0.06] p-3.5 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-300/50 hover:shadow-lg hover:shadow-fuchsia-500/15">
                    <p className="font-mono font-bold text-fuchsia-200" style={{ fontSize: "0.95em" }}>{m.name}</p>
                    <p className="mt-1 whitespace-pre-wrap font-mono text-purple-100/85 [overflow-wrap:anywhere]" style={{ fontSize: "0.85em" }}>{m.syntax}</p>
                    <p className="mt-1.5 leading-relaxed text-purple-100/75" style={{ fontSize: "0.9em" }}>{m.use}</p>
                    {m.ex && <p className="mt-2 whitespace-pre-wrap rounded-lg bg-black/40 px-2.5 py-1.5 font-mono text-emerald-200 [overflow-wrap:anywhere]" style={{ fontSize: "0.82em" }}>Eg: {m.ex}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section id="code-example" className="mt-11 scroll-mt-28">
          <SectionHeading num="04" label="Code Chalao" title="Code Example + Output" />
          <div className="mt-3.5 overflow-hidden rounded-2xl shadow-[0_0_50px_-12px_rgba(217,70,239,0.55)] ring-1 ring-fuchsia-400/30">
            <div className="flex items-center gap-2 bg-[#1d0b38] px-4 py-3 print:hidden">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono text-xs font-semibold text-purple-200/80">{note.id}.py</span>
              <button onClick={copyCode} className="btn-ai ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 px-3.5 py-1.5 text-xs font-bold text-white transition hover:brightness-110">
                {copied ? <><Check className="h-3.5 w-3.5" /> Copied!</> : <><Copy className="h-3.5 w-3.5" /> Copy code</>}
              </button>
            </div>
            <pre className="overflow-x-auto bg-[#140826] p-4 font-mono text-[0.85em] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere] text-fuchsia-50 sm:text-[0.92em]">{note.codeExample}</pre>
            {note.codeOutput && (
              <div className="border-t border-white/10 bg-black/50 px-4 py-3.5">
                <p className="text-[11px] font-black uppercase tracking-widest text-emerald-300/80">Output</p>
                <pre className="mt-1 whitespace-pre-wrap font-mono text-[0.92em] leading-relaxed text-emerald-300">{note.codeOutput}</pre>
              </div>
            )}
          </div>
        </section>

        <section id="real-life" className="mt-11 scroll-mt-28">
          <SectionHeading num="05" label="Board Par Samjhao" title="Real-Life Example" />
          <div className="relative mt-3.5 overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600/25 to-fuchsia-600/20 p-5 ring-1 ring-fuchsia-400/35 sm:p-6">
            <Lightbulb className="absolute -right-4 -top-4 h-24 w-24 text-fuchsia-400/15" aria-hidden="true" />
            <p className="relative leading-[1.85] text-purple-50" style={{ fontSize: "1em" }}>{note.realLife}</p>
          </div>
        </section>

        <section id="common-mistakes" className="mt-11 scroll-mt-28">
          <SectionHeading num="06" label="Galtiyon Se Bacho" title="Common Mistakes" />
          <div className="mt-3.5 rounded-2xl border border-rose-400/30 border-l-4 border-l-rose-400 bg-rose-500/10 p-4 sm:p-5">
            <ul className="space-y-3">
              {(note.commonMistakes || []).map((m, i) => (
                <li key={i} className="flex items-start gap-2.5 leading-[1.75] text-rose-100" style={{ fontSize: "0.95em" }}>
                  <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-rose-300" /><span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sawal-jawab" className="mt-11 scroll-mt-28">
          <SectionHeading num="07" label="Students Se Poochho" title="3 Sawal — Jawab Ke Saath" />
          <p className="mt-2 text-[0.9em] text-purple-200/70">Live class mein pehle sawal poochho, students sochenge — phir <b className="text-fuchsia-300">Jawab dikhao</b> dabao.</p>
          <div className="mt-3.5 space-y-3">
            {(note.askStudents || []).map((qa, i) => {
              const open = openAnswers.has(i);
              return (
                <div key={i} className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur transition hover:border-fuchsia-400/40 sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-500 text-sm font-black text-white shadow-md shadow-fuchsia-500/40">Q{i + 1}</span>
                    <p className="min-w-0 flex-1 font-bold leading-relaxed text-white [overflow-wrap:anywhere]" style={{ fontSize: "1em" }}>{qa.q}</p>
                    <button
                      onClick={() => toggleAnswer(i)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3.5 py-2 text-sm font-bold transition print:hidden ${
                        open ? "bg-white/10 text-purple-100 ring-1 ring-white/25 hover:bg-white/20" : "btn-ai bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white hover:brightness-110"
                      }`}
                    >
                      <Eye className="h-4 w-4" /> {open ? "Chhupao" : "Jawab dikhao"}
                    </button>
                  </div>
                  {open && (
                    <div className="animate-fade-up ml-11 mt-3 rounded-xl bg-emerald-400/10 p-3.5 ring-1 ring-emerald-300/30">
                      <p className="leading-[1.8] text-emerald-100" style={{ fontSize: "0.95em" }}><b className="text-emerald-300">Jawab:</b> {qa.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {note.problems && (
          <section id="problems" className="mt-11 scroll-mt-28">
            <SectionHeading num="08" label="Solve Karo" title="Problems — 1 Solved + 2 Tumhare Liye" />

            <div className="ai-card mt-3.5 rounded-3xl p-5 sm:p-6">
              <span className="rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-md shadow-fuchsia-500/40">Solved Example · Teacher Demo</span>
              <h3 className="font-display mt-3 text-xl font-bold text-white">{note.problems.solved.title}</h3>
              <p className="mt-1 leading-relaxed text-purple-100/90" style={{ fontSize: "0.98em" }}>{note.problems.solved.problem}</p>
              <ol className="mt-3 space-y-1.5">
                {(note.problems.solved.steps || []).map((s, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-purple-50/90" style={{ fontSize: "0.95em" }}>
                    <span className="font-mono mt-0.5 shrink-0 rounded-lg bg-fuchsia-500/25 px-2 py-0.5 text-[11px] font-black text-fuchsia-100 ring-1 ring-fuchsia-300/40">{i + 1}</span>
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-fuchsia-400/25">
                <div className="flex items-center gap-2 bg-[#1d0b38] px-4 py-2.5 print:hidden">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-xs font-semibold text-purple-200/80">solved.py</span>
                  <button onClick={copySolved} className="btn-ai ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 px-3 py-1.5 text-xs font-bold text-white transition hover:brightness-110">
                    {copiedSolved ? <><Check className="h-3.5 w-3.5" /> Copied!</> : <><Copy className="h-3.5 w-3.5" /> Copy code</>}
                  </button>
                </div>
                <pre className="overflow-x-auto bg-[#140826] p-4 font-mono text-[0.85em] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere] text-fuchsia-50 sm:text-[0.92em]">{note.problems.solved.code}</pre>
                {note.problems.solved.output && (
                  <div className="border-t border-white/10 bg-black/50 px-4 py-3">
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300/80">Output</p>
                    <pre className="mt-1 whitespace-pre-wrap font-mono text-[0.92em] leading-relaxed text-emerald-300">{note.problems.solved.output}</pre>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {(note.problems.practice || []).map((pr, i) => {
                const hintOpen = openHints.has(i);
                const solOpen = openSols.has(i);
                return (
                  <div key={i} className="rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur transition hover:border-fuchsia-300/50 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-purple-950">Student Problem {i + 1}</span>
                      <h3 className="font-display text-lg font-bold text-white">{pr.title}</h3>
                    </div>
                    <p className="mt-2 leading-relaxed text-purple-50/90" style={{ fontSize: "0.98em" }}>{pr.problem}</p>
                    <div className="mt-3 flex flex-wrap gap-2 print:hidden">
                      <button onClick={() => toggleSet(setOpenHints, i)} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${hintOpen ? "bg-white/10 text-purple-100 ring-1 ring-white/25" : "bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/40 hover:bg-amber-400/30"}`}>
                        <Lightbulb className="h-4 w-4" /> {hintOpen ? "Hint chhupao" : "Hint dikhao"}
                      </button>
                      <button onClick={() => toggleSet(setOpenSols, i)} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${solOpen ? "bg-white/10 text-purple-100 ring-1 ring-white/25" : "btn-ai bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white hover:brightness-110"}`}>
                        <Eye className="h-4 w-4" /> {solOpen ? "Solution chhupao" : "Solution dekho"}
                      </button>
                    </div>
                    {hintOpen && (
                      <p className="animate-fade-up mt-3 rounded-xl bg-amber-400/10 p-3.5 leading-relaxed text-amber-100 ring-1 ring-amber-300/30" style={{ fontSize: "0.95em" }}>
                        <b>Hint:</b> {pr.hint}
                      </p>
                    )}
                    {solOpen && (
                      <div className="animate-fade-up mt-3">
                        <pre className="overflow-x-auto rounded-2xl bg-[#140826] p-4 font-mono text-[0.85em] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere] text-fuchsia-50 ring-1 ring-fuchsia-400/25 sm:text-[0.92em]">{pr.solutionCode}</pre>
                        {pr.solutionOutput && (
                          <div className="mt-2 rounded-2xl bg-emerald-400/10 p-3.5 ring-1 ring-emerald-300/30">
                            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300/80">Output</p>
                            <pre className="mt-1 whitespace-pre-wrap font-mono text-[0.92em] leading-relaxed text-emerald-300">{pr.solutionOutput}</pre>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {note.interviewTip && (
          <section id="interview-tip" className="mt-11 scroll-mt-28">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-800 via-fuchsia-700 to-pink-600 p-5 text-white shadow-lg shadow-fuchsia-500/30 sm:p-6">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <div className="aurora-blob animate-drift-a -top-10 right-[10%] h-36 w-36 bg-fuchsia-400/50" />
              </div>
              <h2 className="font-display relative flex items-center gap-2.5 text-xl font-bold">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/30 backdrop-blur"><Sparkles className="h-5 w-5 text-amber-300" /></span>
                Interview Tip
                <span className="font-mono rounded-lg bg-white/15 px-2 py-1 text-[11px] font-bold ring-1 ring-white/25">09</span>
              </h2>
              <p className="relative mt-2.5 leading-[1.85] text-fuchsia-50" style={{ fontSize: "1em" }}>{note.interviewTip}</p>
            </div>
          </section>
        )}

        {(note.script || []).length > 0 && (
          <section id="teacher-script" className="mt-11 scroll-mt-28">
            <SectionHeading
              num="10"
              label="Live Mein Bolo"
              title="Teacher Script"
              right={
                <button onClick={copyScript} className="btn-ai ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 px-3.5 py-2 text-xs font-bold text-white transition hover:brightness-110 print:hidden">
                  {copiedScript ? <><Check className="h-3.5 w-3.5" /> Script copied!</> : <><Copy className="h-3.5 w-3.5" /> Copy full script</>}
                </button>
              }
            />
            <p className="mt-2 text-[0.9em] text-purple-200/70">Ye tumhara bolne wala script hai — step by step live class mein bolo, code chalao, sawal poochho. Upar <b className="text-fuchsia-300">Copy full script</b> dabao aur apne notes mein paste kar lo.</p>
            <div className="mt-3.5 space-y-3">
              {(note.script || []).map((s, i) => (
                <div key={i} className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur transition duration-300 hover:border-fuchsia-300/50 hover:shadow-lg hover:shadow-fuchsia-500/15 sm:p-5">
                  <p className="flex items-center gap-2 font-bold text-white">
                    <span className="font-mono shrink-0 rounded-lg bg-fuchsia-500/25 px-2 py-0.5 text-[11px] font-black text-fuchsia-100 ring-1 ring-fuchsia-300/40">{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ fontSize: "0.95em" }}>{s.label}</span>
                  </p>
                  <p className="mt-2 whitespace-pre-line leading-[1.85] text-purple-100/90" style={{ fontSize: "0.95em" }}>{s.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <nav className="mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 print:hidden" aria-label="Previous and next topic">
          {prevNote ? (
            <button onClick={() => setActiveId(prevNote.id)} className="group flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-left backdrop-blur transition hover:-translate-y-0.5 hover:border-fuchsia-300/60 hover:shadow-lg hover:shadow-fuchsia-500/20">
              <ChevronLeft className="h-6 w-6 shrink-0 text-fuchsia-300 transition group-hover:-translate-x-0.5" />
              <span className="min-w-0">
                <span className="block text-[10px] font-black uppercase tracking-widest text-purple-300/70">Pichhla · Day {prevNote.day}</span>
                <span className="block truncate font-bold text-white">{prevNote.title}</span>
              </span>
            </button>
          ) : <span />}
          {nextNote ? (
            <button onClick={() => setActiveId(nextNote.id)} className="group flex items-center justify-end gap-2 rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-right backdrop-blur transition hover:-translate-y-0.5 hover:border-fuchsia-300/60 hover:shadow-lg hover:shadow-fuchsia-500/20">
              <span className="min-w-0">
                <span className="block text-[10px] font-black uppercase tracking-widest text-purple-300/70">Agla · Day {nextNote.day}</span>
                <span className="block truncate font-bold text-white">{nextNote.title}</span>
              </span>
              <ChevronRight className="h-6 w-6 shrink-0 text-fuchsia-300 transition group-hover:translate-x-0.5" />
            </button>
          ) : (
            <span className="flex items-center justify-end gap-2 rounded-2xl bg-gradient-to-r from-purple-600/25 to-fuchsia-500/20 p-4 font-bold text-fuchsia-100 ring-1 ring-fuchsia-300/40">
              <Sparkles className="h-5 w-5 shrink-0 text-amber-300" /> Saare 7 din khatm — shabash!
            </span>
          )}
        </nav>
      </article>

      {/* On-this-page TOC */}
      <aside className="glass-card sticky top-24 hidden h-fit rounded-3xl p-4 xl:block print:hidden" aria-label="On this page">
        <p className="px-2 text-[11px] font-black uppercase tracking-widest text-purple-300/70">Is Page Par</p>
        <nav className="mt-3 space-y-0.5 border-l border-white/15">
          {SECTIONS.map((s) => {
            const active = tocActive === s.id;
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => { e.preventDefault(); document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }); setTocActive(s.id); }}
                className={`relative block py-1.5 pl-4 pr-2 text-[13px] font-semibold transition ${active ? "text-fuchsia-300" : "text-purple-200/70 hover:text-white"}`}
              >
                {active && <span className="absolute -left-px top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-purple-400 to-fuchsia-400" />}
                <span className={`font-mono mr-1.5 text-[10px] ${active ? "text-fuchsia-300" : "text-purple-300/50"}`}>{s.num}</span>
                {s.title}
              </a>
            );
          })}
        </nav>
        <div className="mt-4 rounded-2xl bg-gradient-to-br from-fuchsia-500/25 to-purple-600/20 p-3.5 ring-1 ring-fuchsia-300/30">
          <p className="flex items-center gap-1.5 text-xs font-black text-fuchsia-100"><Bot className="h-4 w-4 text-fuchsia-300" /> Live tip</p>
          <p className="mt-1 text-xs leading-relaxed text-purple-100/80">Code ko copy karke editor mein chalao — students ko live result dikhao.</p>
        </div>
      </aside>
    </div>
  );
}

/* ================= App ================= */

export default function App() {
  return <TeacherApp />;
}

function TeacherApp() {
  const [view, setView] = useState("home");
  const [activeId, setActiveId] = useState(NOTES[0].id);
  const [query, setQuery] = useState("");
  const [textScale, setTextScale] = useState(1); // 0 chhota, 1 bada (default), 2 sabse bada
  const searchDesktopRef = useRef(null);
  const searchMobileRef = useRef(null);

  const activeDay = DAY_META.find((d) => d.day === (NOTES.find((n) => n.id === activeId)?.day || 1));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NOTES;
    return NOTES.filter((n) =>
      [n.title, n.tagline, ...(n.meaning || []), n.syntax || "", n.codeExample || "", n.realLife || ""]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return NOTES.filter((n) =>
      [n.title, n.tagline, ...(n.meaning || []), n.syntax || "", n.codeExample || ""]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (view === "day") window.scrollTo({ top: 0 });
  }, [activeId, view]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable;
      if (e.key === "/" && !typing) {
        e.preventDefault();
        (window.innerWidth >= 768 ? searchDesktopRef : searchMobileRef).current?.focus();
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      const idx = NOTES.findIndex((n) => n.id === activeId);
      if (e.key === "ArrowRight" && NOTES[idx + 1]) { setActiveId(NOTES[idx + 1].id); setView("day"); }
      if (e.key === "ArrowLeft" && NOTES[idx - 1]) { setActiveId(NOTES[idx - 1].id); setView("day"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  function openNote(id) {
    setActiveId(id);
    setView("day");
    window.scrollTo({ top: 0 });
  }

  const searchInput = (ref, cls) => (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-fuchsia-300/80" />
      <input
        ref={ref}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Topic dhundo… (jaise: loop, class, file)"
        className={cls}
        aria-label="Search topics"
      />
      <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-white/25 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-purple-200/80 md:block">/</kbd>
    </div>
  );

  const topicButton = (n) => {
    const active = n.id === activeId;
    const inDayIdx = NOTES.filter((x) => x.day === n.day).findIndex((x) => x.id === n.id) + 1;
    return (
      <button
        key={n.id}
        onClick={() => openNote(n.id)}
        className={`group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left text-sm font-semibold transition-all duration-300 ${
          active
            ? "bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white shadow-lg shadow-fuchsia-500/40"
            : "text-purple-100/85 hover:bg-white/10 hover:text-white"
        }`}
      >
        <span className={`font-mono w-6 shrink-0 text-center text-[11px] font-bold ${active ? "text-fuchsia-100" : "text-fuchsia-300/60 group-hover:text-fuchsia-300"}`}>
          {String(inDayIdx).padStart(2, "0")}
        </span>
        <TopicIcon id={n.id} className="h-4.5 w-4.5 shrink-0" />
        <span className="min-w-0 flex-1 truncate">{n.title}</span>
      </button>
    );
  };

  return (
    <div className="relative min-h-screen overflow-x-clip pb-10 sm:pb-0">
      <AuroraBackground />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#150826]/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-3 sm:px-6">
          <button onClick={() => setView("home")} className="group flex items-center gap-2.5 text-left">
            <span className="animate-pulse-ring relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-700 via-fuchsia-600 to-pink-500 text-white shadow-lg shadow-fuchsia-500/50 transition duration-300 group-hover:rotate-6">
              <Code2 className="h-6 w-6" />
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-purple-950 shadow">
                <Sparkles className="h-2.5 w-2.5" />
              </span>
            </span>
            <span className="leading-tight">
              <span className="font-display block text-lg font-bold tracking-tight text-white sm:text-xl">
                Python Series <span className="text-gradient">Notes</span>
              </span>
              <span className="block text-[11px] font-bold uppercase tracking-widest text-fuchsia-300">Teacher live session · 8:30 PM</span>
            </span>
          </button>

          <div className="mx-auto hidden w-full min-w-0 max-w-md flex-1 md:block">
            {searchInput(searchDesktopRef, "w-full rounded-full border border-white/20 bg-white/10 py-2.5 pl-10 pr-10 text-base sm:text-sm font-medium text-white shadow-inner outline-none backdrop-blur transition placeholder:text-purple-300/60 focus:border-fuchsia-300/60 focus:bg-white/15 focus:ring-4 focus:ring-fuchsia-400/25")}
          </div>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <div className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur" role="group" aria-label="Text size">
              {["A−", "A", "A+"].map((label, i) => (
                <button
                  key={label}
                  onClick={() => setTextScale(i)}
                  className={`rounded-full px-2.5 py-1 font-black transition ${textScale === i ? "bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow shadow-fuchsia-500/40" : "text-purple-200/70 hover:text-white"} ${i === 0 ? "text-xs" : i === 1 ? "text-sm" : "text-base"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <button onClick={() => window.print()} className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-sm font-bold text-purple-100 backdrop-blur transition hover:bg-white/20 sm:inline-flex">
              <Printer className="h-4 w-4" /> Print
            </button>
          </div>
        </div>
      </header>

      {/* Mobile search */}
      <div className="mx-auto max-w-[1240px] px-4 pt-4 sm:px-6 md:hidden print:hidden">
        {searchInput(searchMobileRef, "glass-card w-full rounded-full py-2.5 pl-10 pr-3 text-base font-medium text-white outline-none placeholder:text-purple-300/60 focus:ring-4 focus:ring-fuchsia-400/25")}
      </div>

      <main className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6 sm:py-8">
        {view === "home" ? (
          query.trim() ? (
            <div className="animate-fade-up">
              <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                “{query.trim()}” ke liye <span className="text-gradient">{results.length} result{results.length === 1 ? "" : "s"}</span>
              </h1>
              {results.length === 0 ? (
                <div className="glass-card mt-5 rounded-3xl p-8 text-center">
                  <p className="font-bold text-white">Koi topic nahi mila</p>
                  <p className="mt-1 text-sm text-purple-200/70">Dusra word try karo — jaise “loop”, “class”, “file”, “dict”.</p>
                </div>
              ) : (
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((n) => (
                    <button key={n.id} onClick={() => openNote(n.id)} className="ai-card group rounded-3xl p-5 text-left">
                      <span className="flex items-center justify-between">
                        <span className="font-mono rounded-full bg-fuchsia-500/20 px-2.5 py-1 text-[11px] font-black text-fuchsia-200 ring-1 ring-fuchsia-400/40">DAY {n.day}</span>
                        <ChevronRight className="h-5 w-5 text-fuchsia-300 transition group-hover:translate-x-1" />
                      </span>
                      <span className="font-display mt-3 block text-lg font-bold text-white">{n.title}</span>
                      <span className="mt-1 line-clamp-2 block text-sm text-purple-200/80">{n.tagline}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="animate-fade-up">
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#1d0b38] via-purple-900/70 to-fuchsia-900/60 px-5 py-8 text-center shadow-[0_30px_80px_-20px_rgba(217,70,239,0.45)] sm:px-8 sm:py-12">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <div className="aurora-blob animate-drift-a -top-20 right-[15%] h-56 w-56 bg-fuchsia-500/45" />
                  <div className="bg-grid-dark absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" />
                </div>
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/40 bg-fuchsia-500/15 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-fuchsia-200 backdrop-blur">
                    <Flame className="h-3.5 w-3.5 text-amber-300" /> Roz 8:30 PM · Live Session Notes
                  </span>
                  <h1 className="font-display mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
                    Namaste! Aaj kya
                    <br />
                    <span className="text-gradient">padhayenge?</span>
                  </h1>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-purple-100/85 sm:text-base">
                    7 din ka poora Python course — har topic Hinglish mein, syntax, code with output, real-life example, galtiyan, students ke sawal aur interview tip ke saath. Day select karo, seedha live class mode!
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur"><Clock3 className="h-4 w-4 text-cyan-300" /> 7 Days · {NOTES.length} Topics</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur"><MessageCircle className="h-4 w-4 text-amber-300" /> {NOTES.length * 3} Sawal-Jawab</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-300/40 bg-fuchsia-500/20 px-3 py-1.5 backdrop-blur"><Sparkles className="h-4 w-4 text-fuchsia-200" /> Screen-share ready — bada text</span>
                  </div>
                </div>
              </div>

              <h2 className="font-display mt-9 text-2xl font-bold tracking-tight text-white">Day-wise notes <span className="text-gradient">— day select karo</span></h2>
              <p className="mt-1 text-sm text-purple-200/70">Kisi bhi day card par click karo — us din ke notes khul jayenge. Topic chips se seedha us topic par jump karo.</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {DAY_META.map((meta) => {
                  const dayNotes = NOTES.filter((n) => n.day === meta.day);
                  const FirstIcon = ICONS[dayNotes[0]?.id] || BookOpen;
                  return (
                    <div key={meta.day} className="ai-card group relative overflow-hidden rounded-3xl p-5">
                      <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-fuchsia-500/25 blur-2xl transition-all duration-500 group-hover:bg-fuchsia-500/45" />
                      <div className="relative flex items-center justify-between">
                        <span className="font-mono rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 px-3 py-1 text-[11px] font-black text-white shadow-md shadow-fuchsia-500/40">DAY {String(meta.day).padStart(2, "0")}</span>
                        <span className="text-xs font-bold text-purple-300/70">{dayNotes.length} topics</span>
                      </div>
                      <span className="relative mt-4 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500 p-3 text-white shadow-lg shadow-fuchsia-500/40 transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
                        <FirstIcon className="h-6 w-6" />
                      </span>
                      <p className="font-display relative mt-3 text-lg font-bold leading-snug text-white">{meta.title}</p>
                      <p className="relative mt-1 line-clamp-2 text-sm leading-snug text-purple-200/75">{meta.desc}</p>
                      <div className="relative mt-3 flex flex-wrap gap-1.5">
                        {dayNotes.map((n) => (
                          <button
                            key={n.id}
                            onClick={() => openNote(n.id)}
                            className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-purple-100 ring-1 ring-white/20 backdrop-blur transition hover:bg-fuchsia-500/30 hover:text-white"
                          >
                            {n.title}
                          </button>
                        ))}
                      </div>
                      <button onClick={() => openNote(dayNotes[0]?.id)} className="btn-ai relative mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 px-4 py-2.5 text-sm font-black text-white transition hover:brightness-110">
                        <BookOpen className="h-4 w-4" /> Day {meta.day} kholo
                      </button>
                    </div>
                  );
                })}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500/25 to-pink-600/25 p-5 ring-1 ring-amber-300/40 backdrop-blur">
                  <p className="font-mono rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-black text-purple-950 w-fit">DAY 07 · FINALE</p>
                  <p className="font-display mt-4 text-lg font-bold text-white">Mini Project 🏆</p>
                  <p className="mt-1 text-sm leading-snug text-amber-100/90">Students Marks Manager banao — functions, files, try-except aur OOP sab ek project mein!</p>
                  <button onClick={() => openNote("revision")} className="btn-ai mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-pink-500 px-4 py-2.5 text-sm font-black text-white transition hover:brightness-110">
                    <Sparkles className="h-4 w-4" /> Project guide kholo
                  </button>
                </div>
              </div>
            </div>
          )
        ) : (
          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[290px_minmax(0,1fr)] print:block">
            <aside className="glass-card sticky top-24 hidden h-fit max-h-[calc(100vh-120px)] overflow-y-auto rounded-3xl p-4 lg:block print:hidden" aria-label="Days and topics">
              <p className="px-2 pb-2 text-[11px] font-black uppercase tracking-widest text-purple-300/70">Saare Topics ({NOTES.length})</p>
              <div className="space-y-1">
                {filtered.map((n, i) => (
                  <div key={n.id}>
                    {(i === 0 || filtered[i - 1].day !== n.day) && (
                      <p className="px-2 pb-1 pt-3 text-[10px] font-black uppercase tracking-widest text-fuchsia-300 first:pt-1">
                        Day {n.day} — {DAY_META.find((d) => d.day === n.day)?.title}
                      </p>
                    )}
                    {topicButton(n)}
                  </div>
                ))}
                {filtered.length === 0 && <p className="px-2 py-3 text-sm font-medium text-purple-200/70">Koi topic nahi mila. Dusra word try karo.</p>}
              </div>
            </aside>

            {/* Mobile topic chips */}
            <div className="min-w-0 lg:hidden print:hidden">
              <div className="flex min-w-0 max-w-full gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {filtered.map((n) => {
                  const active = n.id === activeId;
                  return (
                    <button
                      key={n.id}
                      onClick={() => openNote(n.id)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full min-h-11 px-4 py-2.5 text-sm font-bold transition-all duration-300 ${
                        active ? "bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white shadow-lg shadow-fuchsia-500/35" : "glass-card text-purple-100 hover:text-white"
                      }`}
                    >
                      <span className="font-mono text-[10px] font-black opacity-80">D{n.day}</span>
                      {n.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <DayArticle
              note={NOTES.find((n) => n.id === activeId) || NOTES[0]}
              noteIndex={NOTES.findIndex((n) => n.id === activeId)}
              allNotes={NOTES}
              setActiveId={(id) => { setActiveId(id); window.scrollTo({ top: 0 }); }}
              textScale={textScale}
            />
          </div>
        )}
      </main>

      <footer className="mx-auto hidden max-w-[1240px] px-6 pb-8 text-center text-xs font-semibold text-purple-300/60 sm:block print:hidden">
        <span className="inline-flex items-center gap-1.5"><Bot className="h-3.5 w-3.5 text-fuchsia-400" /> Python Series Notes · Teacher's personal live-session notes · Roz 8:30 PM</span>
      </footer>
    </div>
  );
}
