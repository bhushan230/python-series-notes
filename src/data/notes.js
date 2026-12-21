import { DAY12_NOTES } from "./day12.js";
import { DAY37_NOTES } from "./day37.js";
import { DOCS_NOTES } from "./docsChapter5.js";
import { GFG_NOTES } from "./gfgNotes.js";
import { CONCEPTS } from "./concepts.js";
import { methodsFor } from "./methods.js";
import { PROBLEMS } from "./problems.js";

function buildTeacherScript(n) {
  const steps = [
    {
      label: "Shuruaat — 2 minute mein ground set karo",
      text: `Namaste students! Aaj hum ${n.title} seekhenge — ${n.tagline}. Dhyaan se suno: pehle concept samjhenge, phir board par code chalega, phir tumse sawal poochhunga. Copy mat karo, samjho — kyunki interview mein copy-paste nahi chalta, concept chalta hai!`,
    },
    {
      label: "Matlab samjhao — board par is order mein bolo",
      text: (n.meaning || []).join("\n\n"),
    },
  ];
  if (n.syntax) steps.push({ label: "Syntax board par likho", text: n.syntax });
  steps.push({
    label: "Code chalao — live demo dikhao",
    text: `Ab dhyaan se dekho, main code type karke chala raha hoon:\n${n.codeExample}\n\nOutput aisa aana chahiye:\n${n.codeOutput || "(output upar code mein comments mein diya hai)"}\n\nDikha students? Jo bola tha wahi hua — ek-ek line par nazar rakho.`,
  });
  if (n.realLife) steps.push({ label: "Real-life example se jodo", text: n.realLife });
  if (n.commonMistakes?.length) {
    steps.push({
      label: "Galtiyan pakdo — students ko pehle se warn karo",
      text: "Ye galtiyan beginners sabse zyada karte hain, inhe bilkul mat karna:\n" + n.commonMistakes.map((m, i) => `${i + 1}) ${m}`).join("\n"),
    });
  }
  if (n.askStudents?.length) {
    steps.push({
      label: "Sawal poochho — pehle sochne do, phir jawab kholo",
      text: n.askStudents.map((qa, i) => `Sawal ${i + 1}: ${qa.q}\nJawab: ${qa.a}`).join("\n\n"),
    });
  }
  steps.push({
    label: "Closing — interview tip + homework",
    text: `Session khatm karne se pehle interview tip yaad rakho: ${n.interviewTip || "Practice hi sab kuch hai."}\n\nAaj ka homework: is topic ke 5 practice questions khud code karke solve karo. Kal hum wahin se shuru karenge jahan aaj ruke — dhanyavaad, milte hain kal 8:30 baje!`,
  });
  return steps;
}

const _dayCounter = {};
const _withPos = [...DAY12_NOTES, ...DAY37_NOTES, ...DOCS_NOTES, ...GFG_NOTES].map((n) => {
  const pos = _dayCounter[n.day] ?? 0;
  _dayCounter[n.day] = pos + 1;
  return { ...n, _pos: pos };
});
export const NOTES = _withPos
  .sort((a, b) => (a.day - b.day) || ((a.order ?? a._pos) - (b.order ?? b._pos)))
  .map((n) => { const merged = { ...n, concepts: n.concepts || CONCEPTS[n.id] || [], problems: n.problems || PROBLEMS[n.id] || null, methodsDetail: (n.methodsDetail || methodsFor(n.id)).map((m) => (Array.isArray(m) ? { name: m[0], syntax: m[1], use: m[2], ex: m[3] || "" } : m)) }; return { ...merged, script: merged.script || buildTeacherScript(merged) }; });
export const DAY_META = [
  { day: 1, title: "Python Basics", desc: "Installation, keywords, variables, data types & casting, operators & bitwise, conditions, ternary & match, loops, lists, dictionaries" },
  { day: 2, title: "Strings, Tuples, Sets & Comprehension", desc: "Text handling, fixed tuples, unique sets and one-line list building" },
  { day: 3, title: "Functions & Modules", desc: "Functions, recursion, lambda, map/filter, generators, decorators & modules" },
  { day: 4, title: "File Handling & Error Handling", desc: "Read/write files, handle errors with try-except & regex patterns" },
  { day: 5, title: "OOP — Class, Object, Inheritance", desc: "Blueprint classes, objects and inheritance" },
  { day: 6, title: "Advanced OOP + Libraries", desc: "Advanced OOP concepts, NumPy, Pandas & Matplotlib basics" },
  { day: 7, title: "Revision + Quiz + Mini Project", desc: "Mixed revision quiz and build your marks-manager mini project" },
];

export const noteById = (id) => NOTES.find((n) => n.id === id);
export const TOTAL_NOTES = NOTES.length;
