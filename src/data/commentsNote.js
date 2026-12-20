// Day 1 bonus topic: Comments — Single Line & Multi Line (Hinglish).

export const COMMENTS_NOTE = {
  id: "comments",
  day: 1,
  title: "Comments — Single Line & Multi Line",
  tagline: "Code ke saath notes likho: # se ek line, triple quotes se poora paragraph",
  minutes: 5,
  meaning: [
    "Samjho students, comment matlab code ke liye chhota sa note — Python isko padhta hi nahi, ignore kar deta hai. Ye sirf insaanon ke liye hota hai: tum khud baad mein samajh sako ki ye code kyun likha, aur dusra student jo tumhara code padhe wo bhi samajh jaye. Comment wala hissa program mein koi farak nahi lata — code waisa hi chalta hai.",
    "Single-line comment # se shuru hota hai: # ye comment hai likha to us line ka wo hissa Python ke liye gayab. Line ke end mein bhi laga sakte ho: x = 10  # marks, taaki khaali lines bachein. Aur # se shuru hone wali poori line (jaise # print(x)) bilkul nahi chalegi — isse hum code ko temporarily band bhi kar sakte hain bina delete kiye!",
    "Multi-line comment ke liye triple quotes use hote hain — \"\"\"...\"\"\" ya '''...''' — inke beech jitni lines chahiye sab comment ban jati hai. Ek khaas baat: function ke sabse pehli line par triple-quoted text likho to wo docstring ban jata hai — help() ya greet.__doc__ se wo dikh bhi sakta hai. Professional programmers hamesha docstring likhte hain, yehi best practice hai.",
  ],
  syntax: "# single line comment\nx = 10  # inline comment bhi chalega\n\n\"\"\"Multi\nline comment\"\"\"\n\ndef greet():\n    \"\"\"Docstring: function ka introduction\"\"\"\n    return \"Hello!\"",
  codeExample: '# Ye line sirf comment hai - Python ignore karega\nx = 10  # ye bhi comment, value 10 hi hogi\n# print(x + 100)  # ye bhi comment - chalegi hi nahi\nprint(x)  # sirf ye chalega\n\n"""Ye multi-line comment hai.\nDoosri line bhi comment hai.\nPoora paragraph comment ban gaya!"""\n\ndef greet():\n    """Ye docstring hai - function ka introduction"""\n    return "Hello students!"\n\nprint(greet())\nprint(greet.__doc__)',
  codeOutput: "10\nHello students!\nYe docstring hai - function ka introduction",
  realLife: "Board par aise samjhao: comment notebook ke margin mein teacher ki likhi hui note jaisi hai — 'ye step dhyaan se padhna'. Pencil se likhi note asal jawab nahi hoti, sirf samjhane ke liye hoti hai. Code mein bhi comment wahi margin note hai: Python (check karne wala) usko ignore karta hai, student (padhne wala) usse seekhta hai!",
  commonMistakes: [
    "String ke andar # ko comment samajhna: s = \"Price #5\" mein # comment NAHI hai, string ka hissa hai — Python quotes ke andar # ko ignore nahi karta.",
    "Multi-line comment ke closing triple quotes bhool jana: \"\"\" shuru kiya aur band nahi kiya to poora aage ka code comment ban jayega aur output ajeeb aayega. SyntaxError bhi aa sakta hai.",
    "Har line par comment likh dena: code ganda ho jata hai. Comment wahan likho jahan 'kyun' explain karna ho, 'kya' to code khud dikhata hai.",
    "Commented-out purana code mahino tak rakhe rehna — baad mein confuse hoga kaunsa chal raha hai. Kaam ka code comment karo, purana hata do (git hai na version ke liye!).",
  ],
  askStudents: [
    { q: "# comment wali line program mein kya karti hai — chalti hai ya ignore hoti hai?", a: "Python use poori tarah ignore kar deta hai. Comment sirf insaanon ke padhne ke liye hota hai, program output par koi farak nahi padta." },
    { q: "Multi-line comment likhne ke do tareeke kya hain?", a: "Triple double quotes or triple single quotes — dono se multi-line comment banta hai. Function ke andar pehli line par likho to wahi docstring ban jata hai." },
    { q: "Docstring function ke bahar normal comment se alag kyun hai?", a: "Kyunki docstring function ki __doc__ property mein save hota hai — help(greet) ya greet.__doc__ se baad mein padha ja sakta hai. Professional code mein yehi standard hai." },
  ],
  interviewTip: "Interview tip: 'Single-line aur multi-line comment mein kya fark hai?' — # ek line ke liye, triple quotes multiple lines ke liye. Bonus point: function ke andar triple quotes docstring hota hai jo help() mein dikhta hai (PEP 257 standard). Comment hamesha 'kyun' explain karo, 'kya' nahi — ye line interviewer ko pro lagegi.",
};
