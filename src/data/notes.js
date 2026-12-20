import { DAY12_NOTES } from "./day12.js";
import { DAY37_NOTES } from "./day37.js";
import { CONCEPTS } from "./concepts.js";

export const NOTES = [...DAY12_NOTES, ...DAY37_NOTES]
  .sort((a, b) => a.day - b.day)
  .map((n) => ({ ...n, concepts: n.concepts || CONCEPTS[n.id] || [] }));

export const DAY_META = [
  { day: 1, title: "Python Basics", desc: "Installation, variables, data types, operators, conditions, loops, lists & dictionaries" },
  { day: 2, title: "Strings, Tuples, Sets & Comprehension", desc: "Text handling, fixed tuples, unique sets and one-line list building" },
  { day: 3, title: "Functions & Modules", desc: "def functions, lambda, map/filter and imports" },
  { day: 4, title: "File Handling & Error Handling", desc: "Read/write files and handle errors with try-except" },
  { day: 5, title: "OOP — Class, Object, Inheritance", desc: "Blueprint classes, objects and inheritance" },
  { day: 6, title: "Advanced OOP + Libraries", desc: "OOP advanced concepts, NumPy and Pandas introduction" },
  { day: 7, title: "Revision + Quiz + Mini Project", desc: "Mixed revision quiz and build your marks-manager mini project" },
];

export const noteById = (id) => NOTES.find((n) => n.id === id);
export const TOTAL_NOTES = NOTES.length;
