// Small concepts per topic — har topic ko 3 chhote tukdon mein todo,
// taaki live class mein ek concept ek saans mein samjhaya ja sake.
// Body mein \n = line break (teacher screen-share par asani se padhega).

export const CONCEPTS = {
  basics: [
    { t: "Setup check karo", b: "terminal mein python --version chalao\nversion dikha matlab Python ready hai!" },
    { t: "print() = bolna", b: "print(\"Hello\") screen par dikhayega\ntext hamesha quotes ke andar likho" },
    { t: "input() = poochna", b: "input hamesha text (string) deta hai\nnumber chahiye to int(input(...)) lagao" },
  ],
  comments: [
    { t: "Single line: # wala hisaab", b: "# ye comment hai — Python ignore karega\nx = 10  # inline comment bhi chalega" },
    { t: "Multi-line: triple quotes", b: "\"\"\"...\"\"\" ke beech sab comment hai\n'''...''' bhi chalega — dono ek jaise" },
    { t: "Docstring = function ka intro", b: "function ke andar pehli line par likho\nhelp() ya greet.__doc__ se dikhta hai" },
  ],
  variables: [
    { t: "Dabba = variable", b: "age = 16 matlab 'age' dabbe mein 16\nnaam = value — bas, itna hi syntax hai" },
    { t: "Naam ke rules", b: "letter ya _ se shuru, beech mein number OK\nspace aur minus (-) kabhi nahi chalega" },
    { t: "Value badalna = re-assign", b: "x = 5 ke baad x = 10 likha to purani gayi\nx += 5 matlab x = x + 5 (short form)" },
  ],
  datatypes: [
    { t: "4 main types", b: "int = 42 · float = 3.14\nstr = \"text\" · bool = True/False" },
    { t: "Quotes = string pakka", b: "\"42\" bhi string hai, number nahi!\n42 + \"1\" error dega — pehle convert karo" },
    { t: "type() se pehchano", b: "type(5) likha to <class 'int'> milega\nint(\"42\") se text ko number banao" },
  ],
  "data-types-detail": [
    { t: "Teen groups yaad rakho", b: "Numeric: int, float, complex\nSequence: str, list, tuple · Set/Dict/bool/None" },
    { t: "Mutable vs Immutable", b: "list, set, dict badal sakte hain (mutable)\nint, str, tuple fix hain (immutable)" },
    { t: "Bool hai int ka beta!", b: "True + 1 = 2 aata hai — bool int ka subclass hai\nisinstance() check type() se behtar hai" },
  ],
  operators: [
    { t: "/ vs // vs %", b: "/ = 5/2 → 2.5 (hamesha float)\n// = 5//2 → 2 (poora hissa) · % = 5%2 → 1 (bacha hua)" },
    { t: "Order (BODMAS)", b: "pehle **, phir × ÷, phir + −\n7 + 2 * 3 = 13, 27 nahi!" },
    { t: "= vs == dhyaan do", b: "= assign karta hai (value daalna)\n== compare karta hai (True/False jawab)" },
  ],
  conditions: [
    { t: "if-elif-else ka order", b: "sirf PEHLA True block chalega\nsabse bada check (>= 90) sabse pehle likho" },
    { t: "Colon + indent pakka", b: "if ke baad : aur andar wali line indent\nbina iske IndentationError / SyntaxError" },
    { t: "and / or ka khel", b: "and = dono True chahiye\nor = ek bhi True kaafi hai" },
  ],
  loops: [
    { t: "for = list/range ke liye", b: "range(1, 6) matlab 1, 2, 3, 4, 5\nstop value (6) hamesha exclude hoti hai" },
    { t: "while = condition par", b: "jab tak True hai tab tak chalega\ncounter update (i = i + 1) BHOOLNA MAT — infinite loop!" },
    { t: "break vs continue", b: "break = loop wahin khatm\ncontinue = ye round skip, agla round shuru" },
  ],
  "nested-loops": [
    { t: "Loop ke andar loop", b: "bahar wala 1 round = andar wala poora loop\n3 × 4 matlab total 12 iterations" },
    { t: "Dono mein alag naam rakho", b: "bahar i, andar j — same naam = gadbad pakki\nandar wala for ek level zyada indent hota hai" },
    { t: "break ka asli sach", b: "break sirf INNER loop rokta hai\ndono rokne hain to flag variable lagao" },
  ],
  lists: [
    { t: "Index 0 se shuru", b: "pehla item [0], aakhri item [-1]\nlen() = total items, max index = len - 1" },
    { t: "Jodna aur badalna", b: "append(x) end mein jodta hai\nlst[1] = \"Kiwi\" se item badalta hai (mutable!)" },
    { t: "Slice ka rule", b: "lst[1:3] matlab index 1 aur 2\nstop (3) hamesha include NAHI hota" },
  ],
  dictionaries: [
    { t: "Key se value dhoondho", b: "d[\"marks\"] likha to 90 milega\nnaam (key) exact likho — Name galat hai, name sahi!" },
    { t: ".get() = safe tareeka", b: "d[\"missing\"] → KeyError crash!\nd.get(\"missing\", \"default\") → safe default" },
    { t: "Add aur update ek hi line", b: "d[\"city\"] = \"Delhi\" nayi key jodta hai\nd[\"marks\"] = 95 purani value badalta hai" },
  ],
  strings: [
    { t: "Index aur slice", b: "s[0] pehla letter, s[-1] aakhri letter\ns[0:4] = shuru se 4 tak (4 exclude)" },
    { t: "Methods = ready tools", b: ".upper() .lower() .strip() .split() .replace()\njoin se list wapas string banta hai" },
    { t: "String badalti nahi hai", b: "s[0] = 'p' kaam nahi karega (immutable)\nnayi string banao: s = 'P' + s[1:]" },
  ],
  tuples: [
    { t: "Fix dabba ( )", b: "tuple immutable hai — change nahi hota\nfixed data (hafte ke din, coordinates) ke liye best" },
    { t: "Ek item wala trap", b: "(5) sirf number 5 hai — tuple NAHI hai\n(5,) comma lagao to asal tuple banega" },
    { t: "Unpacking = ek line mein assign", b: "a, b = (1, 2) matlab a=1, b=2\nbina temp variable swap: a, b = b, a" },
  ],
  sets: [
    { t: "Duplicates gayab", b: "{1, 2, 2, 3} likha to {1, 2, 3} rahega\nset khud duplicate hata deta hai" },
    { t: "Set maths (Venn)", b: "| union = sab cheezein ek saath\n& intersection = common · - difference = baaki" },
    { t: "Khaali set ka trap", b: "{} khaali dictionary hai — set NAHI!\nkhaali set ke liye set() likho" },
  ],
  listcomp: [
    { t: "Ek line ka loop", b: "[x*x for x in numbers]\nloop + append() ki 3 lines ek line mein!" },
    { t: "if = filter", b: "[x for x in range(10) if x % 2 == 0]\nsirf even numbers aayenge" },
    { t: "Dict/set bhi banta hai", b: "{k: v for k, v in items} dict comprehension\n{x for x in items} set comprehension" },
  ],
  functions: [
    { t: "def banao, () se chalao", b: "def add(a, b): likha = machine taiyaar\nadd(3, 4) = button dabana, result 7" },
    { t: "return vs print", b: "return = value haath mein deta hai\nprint = sirf screen par dikhata hai" },
    { t: "Bina return = None", b: "return bhoole to result None milega\nresult + 1 par error — dhyaan rakho!" },
  ],
  lambda: [
    { t: "Bina naam wala function", b: "lambda x: x * 2 — ek line, ek expression\nreturn nahi likhte, expression hi jawab hai" },
    { t: "Kab use karein", b: "map(), filter(), sorted(key=...) ke saath\nsorted by length: key=lambda w: len(w)" },
    { t: "Kab NAHI use karein", b: "bada logic ho, loop chahiye ho to def banao\nlambda sirf ek expression tak seemit hai" },
  ],
  mapfilter: [
    { t: "map = badlo sab ko", b: "list(map(str, [1, 2])) → [\"1\", \"2\"]\nhar item par function chalega" },
    { t: "filter = chuno sahi ko", b: "sirf True wale items aage badhenge\nlist(filter(lambda x: x > 5, ...))" },
    { t: "list() lapetna mat bhoolo", b: "seedha print karne par <map object> dikhega\nlist(map(...)) likho tabhi values dikhenge" },
  ],
  modules: [
    { t: "Do import styles", b: "import math → math.sqrt(16) (prefix saath)\nfrom math import sqrt → sqrt(16) seedha" },
    { t: "Alias = nickname", b: "import numpy as np — poori duniya yahi karti hai\nimport pandas as pd bhi standard hai" },
    { t: "pip = package dukaan", b: "pip install requests — ready-made code lao\naise hi install hoti hai numpy, pandas" },
  ],
  filehandling: [
    { t: "Modes dhyaan se chuno", b: "\"r\" padho · \"w\" likho (purana MITEGA!)\n\"a\" jodo (purana safe) · \"x\" nayi banao" },
    { t: "with = auto band", b: "with open(...) as f: block khatm = file band\nerror aaye to bhi band — data safe rehta hai" },
    { t: "Padhna teen tareeke", b: "f.read() poori file · f.readline() ek line\nfor line in f — ek-ek line ghumao" },
  ],
  errorhandling: [
    { t: "try = risky kaam", b: "jo code crash kar sakta hai wo try mein rakho\njaise int(input) ya file kholna" },
    { t: "except = safety net", b: "specific error pakdo: ValueError, ZeroDivisionError\nbare except kabhi nahi — bug chhup jata hai" },
    { t: "finally = hamesha chalega", b: "error ho ya na ho, finally pakka chalega\ncleanup (file band) yahin rakho" },
  ],
  oop: [
    { t: "Class = blueprint", b: "Student class ek form hai (khaali)\nobject = bhara hua form (Aarav, Priya)" },
    { t: "__init__ + self", b: "__init__ object bante hi address set karta hai\nself matlab 'ye wala object' khud" },
    { t: "Har object alag data", b: "s1.marks = 85, s2.marks = 35\n-ek class, hazaar objects, sab alag!" },
  ],
  inheritance: [
    { t: "Parent se lo, apna jodo", b: "class Dog(Animal): — brackets mein parent\nAnimal ke methods Dog ko free mein milte hain" },
    { t: "Override = apna version", b: "same naam se method dobara likho to\nchild ka version chalega: Dog.sound() = Woof!" },
    { t: "Copy-paste bandh", b: "ek jagah likho, saare children use karein\nchange ek jagah karo — sab mein reflect hota hai" },
  ],
  oopadvanced: [
    { t: "Polymorphism", b: "ek naam speak(), alag awaaz har class ki\nDog Woof!, Cat Meow! — ek interface, kai roop" },
    { t: "Encapsulation = ATM", b: "_balance private rakho, methods se change karo\npaisa andar locked, tum button use karte ho" },
    { t: "Dunder methods ki taakat", b: "__str__ = print(obj) kaisa dikhega\n__add__ = obj1 + obj2 kaise chalega" },
  ],
  libraries: [
    { t: "NumPy = tez calculator", b: "arr * 2 matlab har number double ek saath\nlist * 2 sirf repeat karta hai — dhyaan do!" },
    { t: "Pandas = Excel in Python", b: "DataFrame = rows + columns wali table\npd.read_csv() se file table ban jati hai" },
    { t: "Pehle 3 kam", b: "df.head() pehli 5 rows dekho\ndf[df['marks'] >= 75] filter · .mean() average" },
  ],
  revision: [
    { t: "Revision = quiz pehle!", b: "pehle mixed quiz do, galtiyan nikalo\nsirf weak topics dobara padho — active recall!" },
    { t: "Mini project recipe", b: "input → function → file save/load → try-except → report\nchhota complete project > bada adhoora project" },
    { t: "Present karna seekho", b: "demo dikhao, flow samjhao, error handling batao\n2 minute mein apna project bolna hi asli skill hai" },
  ],
};
