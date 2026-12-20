// Per-topic problems: 1 solved example (teacher step-by-step) + 2 practice
// problems for students (hint + solution). Merged into every note by notes.js.

export const PROBLEMS = {
  basics: {
    solved: {
      title: "Bill Calculator with Input",
      problem: "User se 2 pankhe (fan) ki price input lo aur total bill print karo (GST 18% extra).",
      steps: ["Pehle dono price input se lo — number chahiye isliye int() lagao", "Total nikaalo: price1 + price2", "GST jodo: total * 1.18", "f-string se bill print karo"],
      code: 'fan1 = int(input("Pehle fan ki price: "))\nfan2 = int(input("Doosre fan ki price: "))\ntotal = fan1 + fan2\nbill = total * 1.18\nprint(f"Total bill (GST ke saath): Rs.{bill}")',
      output: "Pehle fan ki price: 1500\nDoosre fan ki price: 2000\nTotal bill (GST ke saath): Rs.4130.0",
    },
    practice: [
      { title: "Apna Introduction", problem: "Naam, sheher aur age input lo aur ek intro paragraph print karo.", hint: "Teeno input lo, age ko int() mein badlo, f-string use karo.", solutionCode: 'name = input("Naam: ")\ncity = input("Sheher: ")\nage = int(input("Umar: "))\nprint(f"Main {name}, {city} se hoon. Meri umar {age} saal hai.")', solutionOutput: "Naam: Aarav\nSheher: Delhi\nUmar: 16\nMain Aarav, Delhi se hoon. Meri umar 16 saal hai." },
      { title: "Do Number ka Sum", problem: "Do numbers input lo aur unka sum aur average print karo.", hint: "Dono ko int() mein convert karo. Average = sum / 2.", solutionCode: 'a = int(input("Pehla number: "))\nb = int(input("Doosra number: "))\nprint("Sum:", a + b)\nprint("Average:", (a + b) / 2)', solutionOutput: "Pehla number: 10\nDoosra number: 20\nSum: 30\nAverage: 15.0" },
    ],
  },
  comments: {
    solved: {
      title: "Code Ko Samjhao Comments Se",
      problem: "Ek marks wala program likho jismein har line par comment ho ki wo line kya karti hai, aur ek commented-out purani line bhi dikhao.",
      steps: ["Pehle marks variable banao aur inline comment lagao", "Print wali line par comment likho wo kya dikhayegi", "Ek purani calculation line comment karke band karo", "Triple quotes se upar 2-line ka heading comment likho"],
      code: '"""Marks Program\nYe program percentage nikaalta hai"""\nmarks = 85  # student ke marks\n# bonus = 5  # purana code, ab use nahi hota\npercentage = marks * 100 / 100  # percentage formula\nprint("Percentage:", percentage)',
      output: "Percentage: 85.0",
    },
    practice: [
      { title: "Apne Code Ko Explain Karo", problem: "Ek chhota loop likho jo 1 se 3 print kare, har line par comment ke saath ki wo line kya karti hai.", hint: "Har line ke end mein # lagao aur kaam likho — 'kyun' explain karo.", solutionCode: '# 1 se 3 tak ginna hai\nfor i in range(1, 4):  # loop shuru\n    print(i)  # har baar i print hoga', solutionOutput: "1\n2\n3" },
      { title: "Docstring Wala Function", problem: "Ek add() function banao jiske andar docstring likho, phir __doc__ print karke dikhao.", hint: "Function ki pehli line par triple quotes mein likho.", solutionCode: 'def add(a, b):\n    """Do numbers ka sum deta hai"""\n    return a + b\n\nprint(add(2, 3))\nprint(add.__doc__)', solutionOutput: "5\nDo numbers ka sum deta hai" },
    ],
  },
  variables: {
    solved: {
      title: "Shopping Total with +=",
      problem: "Cart mein 3 cheezein jodo: pehle notebook 120, phir pen 50, phir bag 800. Har step ke baad total print karo += use karke.",
      steps: ["total = 0 se shuru karo (khaali cart)", "Har cheez: total += price", "Har baar print karke total dikhao"],
      code: "total = 0\ntotal += 120\nprint(\"Notebook ke baad:\", total)\ntotal += 50\nprint(\"Pen ke baad:\", total)\ntotal += 800\nprint(\"Bag ke baad final:\", total)",
      output: "Notebook ke baad: 120\nPen ke baad: 170\nBag ke baad final: 970",
    },
    practice: [
      { title: "Swap Bina Temp Ke", problem: "a = 10, b = 20 ko bina teesre variable ke swap karo aur print karo.", hint: "Tuple unpacking yaad hai? a, b = b, a ek line mein!", solutionCode: "a, b = 10, 20\na, b = b, a\nprint(a, b)", solutionOutput: "20 10" },
      { title: "Score Tracker", problem: "score = 50 rakho. Pehle +10, phir +5, phir *2 karo += aur * use karke, har step print karo.", hint: "score += 10, score += 5, score = score * 2 — teen lines.", solutionCode: "score = 50\nscore += 10\nprint(score)\nscore += 5\nprint(score)\nscore = score * 2\nprint(score)", solutionOutput: "60\n65\n130" },
    ],
  },
  datatypes: {
    solved: {
      title: "Type Pehchano Game",
      problem: "4 values banao — ek int, ek float, ek string, ek bool — aur har ek ka type() print karo.",
      steps: ["Har type ki ek value variable mein rakho", "type() lagao har variable par", "Dhyaan do: \"42\" string hi rahega, number nahi banega"],
      code: 'a = 42\nb = 9.5\nc = "42"\nd = True\nprint(type(a), type(b), type(c), type(d))',
      output: "<class 'int'> <class 'float'> <class 'str'> <class 'bool'>",
    },
    practice: [
      { title: "String Ko Number Banao", problem: "\"100\" string ko int mein badal kar usmein 23 jodo aur print karo.", hint: "int(\"100\") likho pehle, phir + 23 karo.", solutionCode: 'num = int("100")\nprint(num + 23)\nprint(type(num))', solutionOutput: "123\n<class 'int'>" },
      { title: "Input Ko Number Banao", problem: "User se age input lo aur type print karo — pehle bina int ke, phir int ke saath. Fark dekho!", hint: "Pehle age = input(...), type print karo. Phir age2 = int(age).", solutionCode: 'age = input("Umar daalo: ")\nprint("Bina convert:", type(age))\nage2 = int(age)\nprint("Convert ke baad:", type(age2))', solutionOutput: "Umar daalo: 16\nBina convert: <class 'str'>\nConvert ke baad: <class 'int'>" },
    ],
  },
  "data-types-detail": {
    solved: {
      title: "Mutable vs Immutable Demo",
      problem: "Ek list aur ek tuple banao. List ka pehla item badal kar dikhao, tuple badalne ki koshish karke error dekho (try-except use karo).",
      steps: ["list banao [1, 2, 3], pehla item 99 karo — chalega (mutable)", "tuple banao (1, 2, 3), wahi try karo try-except mein", "Error pakad kar friendly message print karo"],
      code: "lst = [1, 2, 3]\nlst[0] = 99\nprint(\"List badli:\", lst)\n\ntup = (1, 2, 3)\ntry:\n    tup[0] = 99\nexcept TypeError:\n    print(\"Tuple nahi badalta — immutable hai!\")",
      output: "List badli: [99, 2, 3]\nTuple nahi badalta — immutable hai!",
    },
    practice: [
      { title: "Har Type Ki Pehchan", problem: "complex number 2+5j, ek set {1,2}, aur None — teeno ke type() print karo.", hint: "2+5j likho seedha, type() lagao. None ke liye type(None).", solutionCode: "print(type(2 + 5j))\nprint(type({1, 2}))\nprint(type(None))", solutionOutput: "<class 'complex'>\n<class 'set'>\n<class 'NoneType'>" },
      { title: "isinstance() Se Class Check", problem: "isinstance() use karke batao: kya 42 int hai? Kya \"hi\" int hai? Kya True int hai?", hint: "isinstance(value, int) True/False dega teeno ke liye.", solutionCode: "print(isinstance(42, int))\nprint(isinstance(\"hi\", int))\nprint(isinstance(True, int))", solutionOutput: "True\nFalse\nTrue" },
    ],
  },
  operators: {
    solved: {
      title: "Toffee Baanto Problem",
      problem: "Ek teacher ke paas 47 toffees hain, 6 students hain. Har student ko kitni milegi aur kitni bachengi? // aur % use karo.",
      steps: ["47 // 6 = har bacche ka hissa (poora hissa)", "47 % 6 = bachi hui toffees (remainder)", "Dono print karo"],
      code: "toffees = 47\nstudents = 6\nprint(\"Har student ko:\", toffees // students)\nprint(\"Bachi hui:\", toffees % students)",
      output: "Har student ko: 7\nBachi hui: 5",
    },
    practice: [
      { title: "BODMAS Catch Karo", problem: "5 + 3 * 4 aur (5 + 3) * 4 — dono print karo. Dono alag kyun aaye?", hint: "Pehle * hoga 5+12=17. Brackets pehle honge (8)*4=32.", solutionCode: "print(5 + 3 * 4)\nprint((5 + 3) * 4)", solutionOutput: "17\n32" },
      { title: "Even ya Odd Checker", problem: "47 even hai ya odd? % operator se check karke print karo.", hint: "47 % 2 == 0 matlab even, warna odd — if lagao.", solutionCode: "n = 47\nif n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")", solutionOutput: "Odd" },
    ],
  },
  conditions: {
    solved: {
      title: "Age Verifier",
      problem: "Age input lo: 18+ hai to \"Vote de sakte ho\", 16-17 hai to \"2 saal wait karo\", warna \"Pehle padhai karo\".",
      steps: ["age = int(input(...)) lo", "if age >= 18 / elif age >= 16 / else lagao", "Order dhyaan se: bada check (>=18) PEHLE likho"],
      code: 'age = int(input("Tumhari umar? "))\nif age >= 18:\n    print("Vote de sakte ho!")\nelif age >= 16:\n    print("Thoda wait karo, 2 saal baad!")\nelse:\n    print("Pehle padhai karo!")',
      output: "Tumhari umar? 17\nThoda wait karo, 2 saal baad!",
    },
    practice: [
      { title: "Grade Calculator", problem: "Marks input lo: >=90 A, >=75 B, >=60 C, warna Fail print karo.", hint: "if-elif-else chain lagao, bada check pehle.", solutionCode: 'marks = int(input("Marks daalo: "))\nif marks >= 90:\n    print("Grade A")\nelif marks >= 75:\n    print("Grade B")\nelif marks >= 60:\n    print("Grade C")\nelse:\n    print("Fail")', solutionOutput: "Marks daalo: 82\nGrade B" },
      { title: "Scholarship Checker (and)", problem: "marks >= 75 AND attendance >= 80 ho to \"Scholarship mili!\", warna \"Nahi mili\".", hint: "and lagao dono conditions ke beech.", solutionCode: "marks = 80\nattendance = 85\nif marks >= 75 and attendance >= 80:\n    print(\"Scholarship mili!\")\nelse:\n    print(\"Nahi mili\")", solutionOutput: "Scholarship mili!" },
    ],
  },
  loops: {
    solved: {
      title: "1 se 100 Tak Sum (while se)",
      problem: "while loop use karke 1 se 100 tak ka total nikalo aur print karo.",
      steps: ["total = 0, i = 1 rakho", "while i <= 100: total += i, i += 1", "Counter update bhoolna mat — warna infinite loop!"],
      code: "total = 0\ni = 1\nwhile i <= 100:\n    total += i\n    i += 1\nprint(\"Total:\", total)",
      output: "Total: 5050",
    },
    practice: [
      { title: "Ultiginti", problem: "for loop se 10 se 1 tak ulta gin kar print karo.", hint: "range(10, 0, -1) — teesra number step hai aur negative hoga.", solutionCode: "for i in range(10, 0, -1):\n    print(i)", solutionOutput: "10\n9\n8\n7\n6\n5\n4\n3\n2\n1" },
      { title: "5 Ka Table (while se)", problem: "while loop se 5 ka table 1 se 10 tak print karo format mein: 5 x 1 = 5.", hint: "i = 1 rakho, while i <= 10, andar f-string print, i += 1.", solutionCode: 'i = 1\nwhile i <= 10:\n    print(f"5 x {i} = {5 * i}")\n    i += 1', solutionOutput: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\n5 x 6 = 30\n5 x 7 = 35\n5 x 8 = 40\n5 x 9 = 45\n5 x 10 = 50" },
    ],
  },
  "nested-loops": {
    solved: {
      title: "Star Triangle Banao",
      problem: "Nested loop se star triangle banao: pehli row 1 star, dusri row 2 stars, teesri row 3 stars.",
      steps: ["Bahar wala loop rows ke liye: range(1, 5)", "Andar wala loop row ke stars ke liye: range(1, i+1)", "Har row ke baad print() khaali — nayi line ke liye"],
      code: 'for i in range(1, 5):\n    for j in range(1, i + 1):\n        print("*", end=" ")\n    print()',
      output: "* \n* * \n* * * \n* * * * ",
    },
    practice: [
      { title: "Multiplication Table Pagalpan", problem: "2 se 3 tak ki table nested loop se banao (2x1=2 … 3x3=9), har table ke baad ek line gap do.", hint: "Bahar n in [2,3], andar i in range(1,4), print f-string mein.", solutionCode: 'for n in [2, 3]:\n    for i in range(1, 4):\n        print(f"{n} x {i} = {n * i}")\n    print("---")', solutionOutput: "2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n---\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n---" },
      { title: "Break Se Inner Roko", problem: "1 se 10 loop mein 5 aate hi break lagao — output sirf 1 2 3 4 aana chahiye.", hint: "if i == 5: break lagao print se PEHLE.", solutionCode: "for i in range(1, 11):\n    if i == 5:\n        break\n    print(i)", solutionOutput: "1\n2\n3\n4" },
    ],
  },
  lists: {
    solved: {
      title: "Marks Analyzer",
      problem: "marks = [55, 82, 91, 40, 73] di hai. Total, average aur sabse zyada marks print karo loop use karke (max() bina).",
      steps: ["total = 0 rakho, for loop se har mark jodo", "Average = total / len(marks)", "Sabse zyada: har mark ko check karo, bada mile to save karo"],
      code: "marks = [55, 82, 91, 40, 73]\ntotal = 0\ntop = 0\nfor m in marks:\n    total += m\n    if m > top:\n        top = m\nprint(\"Total:\", total)\nprint(\"Average:\", total / len(marks))\nprint(\"Topper:\", top)",
      output: "Total: 341\nAverage: 68.2\nTopper: 91",
    },
    practice: [
      { title: "List Mein Jodo Aur GinO", problem: "Ek khaali list banao, append se 10, 20, 30 daalo, phir len() aur list print karo.", hint: "lst.append(10) teen baar, phir print(len(lst)).", solutionCode: "lst = []\nlst.append(10)\nlst.append(20)\nlst.append(30)\nprint(lst)\nprint(len(lst))", solutionOutput: "[10, 20, 30]\n3" },
      { title: "Slice Ka Kamal", problem: "numbers = [5, 12, 8, 20, 15] se pehle 3 numbers ki nayi list slice se banao aur print karo.", hint: "numbers[:3] likho — stop 3 exclude hoga, pehle 3 milenge.", solutionCode: "numbers = [5, 12, 8, 20, 15]\nprint(numbers[:3])\nprint(numbers[-2:])", solutionOutput: "[5, 12, 8]\n[20, 15]" },
    ],
  },
  dictionaries: {
    solved: {
      title: "Student Record System",
      problem: "Ek student dict banao (name, marks, city). Marks update karo 95, nayi key grade jodo, phir poora record print karo.",
      steps: ["dict banao {\"name\": ..., \"marks\": 88, ...}", "marks update: student[\"marks\"] = 95", "Nayi key: student[\"grade\"] = \"A\"", "Poora dict aur len print karo"],
      code: 'student = {"name": "Aarav", "marks": 88, "city": "Delhi"}\nstudent["marks"] = 95\nstudent["grade"] = "A"\nprint(student)\nprint("Keys:", len(student))',
      output: "{'name': 'Aarav', 'marks': 95, 'city': 'Delhi', 'grade': 'A'}\nKeys: 4",
    },
    practice: [
      { title: "Safe .get() Access", problem: "student dict mein age key nahi hai. .get() use karke age print karo bina KeyError ke — default \"Unknown\" do.", hint: "student.get(\"age\", \"Unknown\") — dusra argument default hai.", solutionCode: 'student = {"name": "Priya", "marks": 92}\nprint(student.get("age", "Unknown"))\nprint(student.get("name"))', solutionOutput: "Unknown\nPriya" },
      { title: "Keys aur Values Alag-Alag", problem: "Ek fruit dict banao {\"apple\": 12, \"mango\": 7} — keys() aur values() print karo, phir len() bhi.", hint: "d.keys() saari keys, d.values() saari values deta hai.", solutionCode: 'fruits = {"apple": 12, "mango": 7}\nprint(list(fruits.keys()))\nprint(list(fruits.values()))\nprint(len(fruits))', solutionOutput: "['apple', 'mango']\n[12, 7]\n2" },
    ],
  },
  strings: {
    solved: {
      title: "Naam Cleaner Banao",
      problem: "names = [\"  aarav \", \"PRIYA\", \"kabir  \"] di hai. Har naam ko saaf karke print karo: extra spaces hatao, pehla letter capital karo.",
      steps: ["Har naam par strip() lagao — aage-peeche spaces gayab", "Phir title() lagao — \"Aarav\" style banega", "Loop se teeno par lagao aur print karo"],
      code: 'names = ["  aarav ", "PRIYA", "kabir  "]\nfor n in names:\n    print(n.strip().title())',
      output: "Aarav\nPriya\nKabir",
    },
    practice: [
      { title: "Slice Se Pehla Word", problem: "sentence = \"Python is very fun\" se sirf pehla word slice karke print karo.", hint: "sentence[0:6] try karo — Python 6 letters ka hai, stop 6 exclude hoga sahi!", solutionCode: 'sentence = "Python is very fun"\nprint(sentence[0:6])\nprint(sentence[:6])', solutionOutput: "Python\nPython" },
      { title: "Word Counter", problem: "Ek line input lo aur usmein kitne words hain woh print karo split() use karke.", hint: "line.split() list dega, len() uska size hai.", solutionCode: 'line = input("Ek line likho: ")\nwords = line.split()\nprint("Words:", len(words))', solutionOutput: "Ek line likho: Python is fun\nWords: 3" },
    ],
  },
  tuples: {
    solved: {
      title: "Coordinates Wala Program",
      problem: "point = (10, 20) diya hai. x aur y alag variables mein nikalo (unpacking), phir unka sum print karo.",
      steps: ["x, y = point likho — ek line mein dono assign", "Sum nikalo x + y", "Print karo dono variables alag se bhi"],
      code: "point = (10, 20)\nx, y = point\nprint(\"x:\", x, \"y:\", y)\nprint(\"Sum:\", x + y)",
      output: "x: 10 y: 20\nSum: 30",
    },
    practice: [
      { title: "Subjects Tuple Fix Rakho", problem: "subjects = (\"Maths\", \"Science\", \"English\") banao, pehla subject aur total subjects print karo. Phir ek subject badalne ki koshish karke dekho kya hota hai.", hint: "subjects[0] pehla hoga. Badalne par TypeError — try-except lagana ho to use karo, warna comment mein likho.", solutionCode: 'subjects = ("Maths", "Science", "English")\nprint(subjects[0])\nprint("Total:", len(subjects))\n# subjects[0] = "Hindi"  # TypeError! Tuple immutable hai', solutionOutput: "Maths\nTotal: 3" },
      { title: "Range Return Karo Tuple Mein", problem: "Ek tuple (5, 10, 15) banao aur unpack karke teeno ko alag print karo.", hint: "a, b, c = (5, 10, 15) ek line mein teeno assign!", solutionCode: "a, b, c = (5, 10, 15)\nprint(a)\nprint(b)\nprint(c)", solutionOutput: "5\n10\n15" },
    ],
  },
  sets: {
    solved: {
      title: "Duplicate Hatao + Common Dhundo",
      problem: "Do lists di hain: a = [10, 20, 30, 20], b = [20, 40, 10]. (1) a ke duplicates hatao set se. (2) Dono mein common numbers nikalo.",
      steps: ["set(a) lagao — duplicate 20 gayab ho jayega", "Common ke liye & (intersection) lagao dono sets par", "sorted() se saaf order mein print karo"],
      code: "a = [10, 20, 30, 20]\nb = [20, 40, 10]\nprint(\"Unique a:\", sorted(set(a)))\nprint(\"Common:\", sorted(set(a) & set(b)))",
      output: "Unique a: [10, 20, 30]\nCommon: [10, 20]",
    },
    practice: [
      { title: "Union–Intersection Practice", problem: "A = {1,2,3,4}, B = {3,4,5} diya hai. Union, intersection aur A-B difference print karo.", hint: "sorted(A | B), sorted(A & B), sorted(A - B) teeno try karo.", solutionCode: "A = {1, 2, 3, 4}\nB = {3, 4, 5}\nprint(sorted(A | B))\nprint(sorted(A & B))\nprint(sorted(A - B))", solutionOutput: "[1, 2, 3, 4, 5]\n[3, 4]\n[1, 2]" },
      { title: "Attendance Set", problem: "Ek set banao students ka, add() se 3 naam jodo, ek duplicate dobara add karo — dekho len kitna rehta hai.", hint: "Set duplicate khud hata deta hai — len check karo!", solutionCode: 'present = set()\npresent.add("Aarav")\npresent.add("Priya")\npresent.add("Aarav")  # duplicate!\nprint(present)\nprint(len(present))', solutionOutput: "{'Priya', 'Aarav'}\n2" },
    ],
  },
  listcomp: {
    solved: {
      title: "Marks Filter Machine",
      problem: "marks = [45, 82, 91, 30, 76] di hai. Comprehension se (1) sirf pass wale (>=40) nikalo, (2) unke double banao.",
      steps: ["Pass list: [m for m in marks if m >= 40]", "Double list: [m * 2 for m in marks]", "Dono print karo"],
      code: "marks = [45, 82, 91, 30, 76]\npassed = [m for m in marks if m >= 40]\ndoubled = [m * 2 for m in marks]\nprint(\"Pass:\", passed)\nprint(\"Double:\", doubled)",
      output: "Pass: [45, 82, 91, 76]\nDouble: [90, 164, 182, 60, 152]",
    },
    practice: [
      { title: "Squares Ek Line Mein", problem: "1 se 5 tak ke squares comprehension se banao aur print karo.", hint: "[x*x for x in range(1, 6)] — bas ek line!", solutionCode: "squares = [x * x for x in range(1, 6)]\nprint(squares)", solutionOutput: "[1, 4, 9, 16, 25]" },
      { title: "Strings Ko Upper Karo", problem: "words = [\"python\", \"code\", \"fun\"] diya hai — sab ko UPPER case mein nayi list banao comprehension se.", hint: "Har word par .upper() lagao: [w.upper() for w in words].", solutionCode: 'words = ["python", "code", "fun"]\nupper = [w.upper() for w in words]\nprint(upper)', solutionOutput: "['PYTHON', 'CODE', 'FUN']" },
    ],
  },
  functions: {
    solved: {
      title: "Grade Function Banao",
      problem: "Ek function grade(marks) banao jo marks dekar A/B/C/Fail return kare. Phir 85 daal kar test karo.",
      steps: ["def grade(marks): likho, andar if-elif-else lagao", "Har branch mein return karo (print nahi!)", "print(grade(85)) karke result dikhao"],
      code: 'def grade(marks):\n    if marks >= 90:\n        return "A"\n    elif marks >= 75:\n        return "B"\n    elif marks >= 60:\n        return "C"\n    return "Fail"\n\nprint(grade(85))',
      output: "B",
    },
    practice: [
      { title: "Square Function", problem: "Ek function square(x) banao jo x ka square return kare. square(9) print karo.", hint: "return x * x likho andar, phir call karo square(9).", solutionCode: "def square(x):\n    return x * x\n\nprint(square(9))", solutionOutput: "81" },
      { title: "Default Parameter Wala Greet", problem: "greet(name=\"Student\") function banao jo Hello bole. Bina argument aur \"Aarav\" ke saath dono baar chalao.", hint: "Default value brackets mein \"Student\" likho param ke saath.", solutionCode: 'def greet(name="Student"):\n    print(f"Hello, {name}!")\n\ngreet()\ngreet("Aarav")', solutionOutput: "Hello, Student!\nHello, Aarav!" },
    ],
  },
  lambda: {
    solved: {
      title: "Length Se Sort Karo (lambda key)",
      problem: "words = [\"banana\", \"fig\", \"kiwi\", \"apple\"] diya hai. sorted() ko lambda key dekar sabse chhote word se bade tak sort karo.",
      steps: ["sorted(words, key=...) chalao", "key=lambda w: len(w) do — har word ki length rule banegi", "Result print karo"],
      code: 'words = ["banana", "fig", "kiwi", "apple"]\nresult = sorted(words, key=lambda w: len(w))\nprint(result)',
      output: "['fig', 'kiwi', 'banana', 'apple']",
    },
    practice: [
      { title: "Lambda Double Banao", problem: "Lambda se ek function banao jo number ko double kare, 7 daal kar test karo.", hint: "f = lambda x: x * 2 likho, phir f(7).", solutionCode: "double = lambda x: x * 2\nprint(double(7))", solutionOutput: "14" },
      { title: "Do Number Jodo Lambda Se", problem: "Lambda banao jo do numbers jode, 5 aur 8 daal kar print karo.", hint: "Do parameters: lambda a, b: a + b.", solutionCode: "add = lambda a, b: a + b\nprint(add(5, 8))", solutionOutput: "13" },
    ],
  },
  mapfilter: {
    solved: {
      title: "Prices Pehle Double, Phir 100 Se Bade",
      problem: "prices = [20, 60, 120] diya hai. (1) map se sab double karo. (2) filter se sirf 100 se bade chuno (double ke baad wali list par nahi, original par lambda x > 50 lagakar samjho).",
      steps: ["map(lambda x: x*2, prices) chalao, list() lagao", "filter(lambda x: x > 50, prices) original par lagao", "Dono list() mein print karo"],
      code: "prices = [20, 60, 120]\ndoubled = list(map(lambda x: x * 2, prices))\nprint(\"Double:\", doubled)\nbig = list(filter(lambda x: x > 50, prices))\nprint(\"Bade:\", big)",
      output: "Double: [40, 120, 240]\nBade: [60, 120]",
    },
    practice: [
      { title: "Strings Ko Numbers Mein Badlo", problem: "map use karke [\"10\", \"20\", \"30\"] ko integers ki list banao.", hint: "map(int, [...]) — built-in int function hi kaafi hai!", solutionCode: 'nums = list(map(int, ["10", "20", "30"]))\nprint(nums)', solutionOutput: "[10, 20, 30]" },
      { title: "Even Filter Karo", problem: "1 se 15 tak ke numbers mein sirf even filter karke print karo.", hint: "filter(lambda x: x % 2 == 0, range(1, 16)).", solutionCode: "evens = list(filter(lambda x: x % 2 == 0, range(1, 16)))\nprint(evens)", solutionOutput: "[2, 4, 6, 8, 10, 12, 14]" },
    ],
  },
  modules: {
    solved: {
      title: "Math Module Ke 3 Functions",
      problem: "math import karke sqrt, ceil aur factorial — teeno chala kar dikhao.",
      steps: ["import math likho upar", "math.sqrt(81), math.ceil(4.2), math.factorial(5) chalao", "Teeno print karo"],
      code: "import math\nprint(math.sqrt(81))\nprint(math.ceil(4.2))\nprint(math.factorial(5))",
      output: "9.0\n5\n120",
    },
    practice: [
      { title: "Dice Roll Simulator", problem: "random se 1 se 6 ke beech 5 random numbers print karo (dice roll jaisa).", hint: "from random import randint likho, loop mein 5 baar chalao.", solutionCode: "from random import randint\nfor i in range(5):\n    print(\"Roll:\", randint(1, 6))", solutionOutput: "Roll: (har baar alag number 1–6)" },
      { title: "Apna Module Banao", problem: "Ek file greet.py banao jismein hello() function ho jo \"Namaste!\" print kare. Dusri file se import karke chalao. (Colab mein dono cells alag samjho.)",
        hint: "Pehli file/cell mein function banao, dusri mein import karke call karo — Colab mein ek hi cell mein dono try karo.",
        solutionCode: '# greet.py jaisi file mein:\ndef hello():\n    print("Namaste!")\n\n# dusri file mein:\n# import greet\ngreet_hello = hello  # yahan seedha call karke dikhaya\ngreet_hello()', solutionOutput: "Namaste!" },
    ],
  },
  filehandling: {
    solved: {
      title: "Daily Diary File Mein Likho",
      problem: "Ek diary.txt file banao with block use karke. Usko \"w\" se likho (2 lines), phir \"a\" se ek line jodo, phir read karke poora print karo.",
      steps: ["with open(..., \"w\") as f: do lines likho", "with open(..., \"a\") as f: ek line append karo", "with open(..., \"r\") as f: read karke print karo"],
      code: 'with open("diary.txt", "w") as f:\n    f.write("Day 4: File Handling seekha\\n")\n    f.write("Aaj ka din bohot achha gaya\\n")\n\nwith open("diary.txt", "a") as f:\n    f.write("Ye line append hui\\n")\n\nwith open("diary.txt", "r") as f:\n    print(f.read())',
      output: "Day 4: File Handling seekha\nAaj ka din bohot achha gaya\nYe line append hui",
    },
    practice: [
      { title: "Shopping List File", problem: "shopping.txt mein 3 cheezein likho (ek-ek line), phir file padhkar print karo.", hint: "Pehle \"w\" se teeno lines likho, phir \"r\" se read karo.", solutionCode: 'with open("shopping.txt", "w") as f:\n    f.write("Notebook\\nPen\\nBag\\n")\n\nwith open("shopping.txt", "r") as f:\n    print(f.read())', solutionOutput: "Notebook\nPen\nBag" },
      { title: "Lines Gino", problem: "Ek file mein 4 lines likho, phir loop se har line print karke total lines gino.", hint: "for line in f: chalao, count += 1 har iteration mein.", solutionCode: 'with open("lines.txt", "w") as f:\n    f.write("Line1\\nLine2\\nLine3\\nLine4\\n")\n\ncount = 0\nwith open("lines.txt") as f:\n    for line in f:\n        print(line.strip())\n        count += 1\nprint("Total lines:", count)', solutionOutput: "Line1\nLine2\nLine3\nLine4\nTotal lines: 4" },
    ],
  },
  errorhandling: {
    solved: {
      title: "Safe Division App",
      problem: "Divisor input lo aur 100 ko usse divide karo — galat input aur zero dono se bachao try-except se.",
      steps: ["try mein int(input) aur division rakho", "except ValueError: number nahi hai wala message", "except ZeroDivisionError: zero wala message", "finally: hamesha \"Done\" print karo"],
      code: "try:\n    n = int(input(\"Number daalo: \"))\n    print(100 / n)\nexcept ValueError:\n    print(\"Ye number nahi hai!\")\nexcept ZeroDivisionError:\n    print(\"Zero se divide nahi hota!\")\nfinally:\n    print(\"Program safely khatm.\")",
      output: "Number daalo: 0\nZero se divide nahi hota!\nProgram finished safely. (agar abc daala to: Ye number nahi hai!)",
    },
    practice: [
      { title: "Missing File Pakdo", problem: "Ek aisi file kholne ki koshish karo jo hai hi nahi — FileNotFoundError pakad kar friendly message dikhao.", hint: "try mein open(\"nahi_hai.txt\"), except FileNotFoundError lagao.", solutionCode: 'try:\n    with open("nahi_hai.txt") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print("File nahi mili! Pehle file banao.")', solutionOutput: "File nahi mili! Pehle file banao." },
      { title: "finally Hamesha Chalta Hai", problem: "Ek try block banao jo success bhi ho, aur finally mein \"Hamesha chalega!\" print karo. Phir error wala case bhi try karo.", hint: "try mein print(10/2) success case, phir int(\"abc\") error case — dono mein finally chalega.", solutionCode: "try:\n    print(10 / 2)\nfinally:\n    print(\"Hamesha chalega!\")\n\ntry:\n    int(\"abc\")\nexcept ValueError:\n    print(\"Error pakda gaya\")\nfinally:\n    print(\"Hamesha chalega!\")", solutionOutput: "5.0\nHamesha chalega!\nError pakda gaya\nHamesha chalega!" },
    ],
  },
  oop: {
    solved: {
      title: "Car Class Banao",
      problem: "Ek Car class banao jismein brand aur year __init__ mein set hon, aur ek drive() method ho jo \"Car chal rahi hai\" return kare. Do cars banao aur test karo.",
      steps: ["class Car: likho, __init__(self, brand, year) banao", "self.brand = brand, self.year = year set karo", "drive() method banao jo string return kare", "Do objects banao aur unke attributes/method print karo"],
      code: 'class Car:\n    def __init__(self, brand, year):\n        self.brand = brand\n        self.year = year\n\n    def drive(self):\n        return f"{self.brand} chal rahi hai!"\n\nc1 = Car("Tata", 2022)\nc2 = Car("Hyundai", 2024)\nprint(c1.brand, c1.drive())\nprint(c2.brand, c2.drive())',
      output: "Tata Tata chal rahi hai!\nHyundai Hyundai chal rahi hai!",
    },
    practice: [
      { title: "Book Class Banao", problem: "Book class banao title aur author ke saath. Do books banao aur dono ke title print karo.", hint: "__init__ mein self.title, self.author set karo; phir book1.title print karo.", solutionCode: 'class Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\nb1 = Book("Python Basics", "TuteDude")\nb2 = Book("Data Handbook", "Sharma")\nprint(b1.title, "by", b1.author)\nprint(b2.title, "by", b2.author)', solutionOutput: "Python Basics by TuteDude\nData Handbook by Sharma" },
      { title: "BankAccount Balance", problem: "Ek BankAccount class banao jismein balance attribute ho aur add_money(amount) method balance badhaye. 500 daalo, 200 jodo, balance print karo.", hint: "__init__ mein self.balance = 500, method mein self.balance += amount.", solutionCode: "class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def add_money(self, amount):\n        self.balance += amount\n\nacc = BankAccount(500)\nacc.add_money(200)\nprint(\"Balance:\", acc.balance)", solutionOutput: "Balance: 700" },
    ],
  },
  inheritance: {
    solved: {
      title: "Animal → Dog Inheritance",
      problem: "Animal class banao eat() ke saath. Dog(Animal) banao jo eat() inherit kare aur apna sound() override kare. Dog ka object bana kar dono method chalao.",
      steps: ["Animal class: eat() aur sound() banao", "class Dog(Animal): likho — sirf sound() override karo", "Dog() object banao, eat() parent se milega, sound() apna hoga"],
      code: 'class Animal:\n    def eat(self):\n        return "Khana kha raha hai"\n    def sound(self):\n        return "..."\n\nclass Dog(Animal):\n    def sound(self):\n        return "Woof!"\n\nd = Dog()\nprint(d.eat())\nprint(d.sound())',
      output: "Khana kha raha hai\nWoof!",
    },
    practice: [
      { title: "Vehicle → Bike Banao", problem: "Vehicle class mein start() method banao. Bike( Vehicle ) banao jo start() inherit kare aur honk() apna jode. Dono chalao.", hint: "Parent ka method child ko free mein milta hai — sirf naya method likho.", solutionCode: 'class Vehicle:\n    def start(self):\n        return "Engine start!"\n\nclass Bike(Vehicle):\n    def honk(self):\n        return "Peep peep!"\n\nb = Bike()\nprint(b.start())\nprint(b.honk())', solutionOutput: "Engine start!\nPeep peep!" },
      { title: "Student → Topper Special", problem: "Student class mein naam aur marks rakho, result() method banao. Topper(Student) banao jo extra method scholarship() jode. Dono ke objects par test karo.", hint: "Topper ko Student se inherit karo, sirf scholarship() naya likho.", solutionCode: 'class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def result(self):\n        return "Pass" if self.marks >= 40 else "Fail"\n\nclass Topper(Student):\n    def scholarship(self):\n        return "Scholarship mili!"\n\nt = Topper("Aarav", 92)\nprint(t.result())\nprint(t.scholarship())', solutionOutput: "Pass\nScholarship mili!" },
    ],
  },
  oopadvanced: {
    solved: {
      title: "Polymorphism Demo — Ek Loop, Kai Awaazein",
      problem: "Animal class mein speak() banao. Dog aur Cat usko override karein. Ek list mein dono ke objects rakho aur ek hi loop se speak() chalao.",
      steps: ["Animal.speak() default \"...\" return kare", "Dog.speak() \"Woof!\", Cat.speak() \"Meow!\" override karein", "for loop mein har animal par speak() chalao — polymorphism dikhega"],
      code: 'class Animal:\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return "Woof!"\n\nclass Cat(Animal):\n    def speak(self):\n        return "Meow!"\n\nfor a in [Dog(), Cat()]:\n    print(a.speak())',
      output: "Woof!\nMeow!",
    },
    practice: [
      { title: "Private Balance Wala Account", problem: "BankAccount banao jismein _balance private ho (_balance naam se). deposit() aur get_balance() methods banao, 1000 jama karke balance print karo.", hint: "self._balance = balance likho __init__ mein, methods se hi access do.", solutionCode: "class BankAccount:\n    def __init__(self, balance):\n        self._balance = balance\n\n    def deposit(self, amount):\n        self._balance += amount\n\n    def get_balance(self):\n        return self._balance\n\nacc = BankAccount(500)\nacc.deposit(1000)\nprint(acc.get_balance())", solutionOutput: "1500" },
      { title: "__str__ Se Sundar Print", problem: "Book class mein __str__ banao taaki print(book) seedha \"Title by Author\" dikhaye.", hint: "def __str__(self): return f\"{self.title} by {self.author}\" likho.", solutionCode: 'class Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\n    def __str__(self):\n        return f"{self.title} by {self.author}"\n\nb = Book("Python Basics", "TuteDude")\nprint(b)', solutionOutput: "Python Basics by TuteDude" },
    ],
  },
  libraries: {
    solved: {
      title: "Marks Ka Average NumPy Se",
      problem: "marks ki list ko NumPy array mein badlo, double karo, average aur max nikalo.",
      steps: ["import numpy as np likho", "np.array([...]) banao", "arr * 2, arr.mean(), arr.max() print karo"],
      code: "import numpy as np\n\nmarks = np.array([55, 82, 91, 40, 73])\nprint(\"Double:\", marks * 2)\nprint(\"Average:\", marks.mean())\nprint(\"Sabse zyada:\", marks.max())",
      output: "Double: [110 164 182  80 146]\nAverage: 68.2\nSabse zyada: 91",
    },
    practice: [
      { title: "Pandas CSV Pehla Jhalak", problem: "Ek chhoti CSV string se DataFrame banao (io.StringIO use karke), head() aur marks ka average print karo.", hint: "import pandas as pd, io — pd.read_csv(io.StringIO(csv_text)).", solutionCode: 'import pandas as pd, io\n\ncsv_text = "name,marks\\nAarav,85\\nPriya,62\\nKabir,45"\ndf = pd.read_csv(io.StringIO(csv_text))\nprint(df.head(2))\nprint("Average:", df["marks"].mean())', solutionOutput: "     name  marks\n0  Aarav     85\n1  Priya     62\nAverage: 64.0" },
      { title: "Filter Karke Form Banao", problem: "Upar wale DataFrame jaisa data banao, sirf marks >= 75 wale rows filter karke print karo.", hint: "df[df[\"marks\"] >= 75] boolean filter lagao.", solutionCode: 'import pandas as pd, io\n\ncsv_text = "name,marks\\nAarav,85\\nPriya,62\\nKabir,45"\ndf = pd.read_csv(io.StringIO(csv_text))\nprint(df[df["marks"] >= 75])', solutionOutput: "     name  marks\n0  Aarav     85" },
    ],
  },
  revision: {
    solved: {
      title: "Mini Project Ka Skeleton",
      problem: "Marks manager ka chhota skeleton banao: grade() function, students list, savez/load file ke saath try-except. Chala kar dikhao.",
      steps: ["grade(marks) function banao if-elif se", "students ki list banao naam+marks ke tuples ke saath", "for loop mein har student ka grade print karo"],
      code: 'def grade(marks):\n    if marks >= 90: return "A"\n    elif marks >= 75: return "B"\n    elif marks >= 60: return "C"\n    return "Fail"\n\nstudents = [("Aarav", 85), ("Priya", 62), ("Kabir", 45)]\nfor name, marks in students:\n    print(name, marks, grade(marks))',
      output: "Aarav 85 B\nPriya 62 C\nKabir Fail",
    },
    practice: [
      { title: "Apna Project Extend Karo", problem: "Upar wale marks manager mein ek naya function add karo jo topper ka naam return kare, phir use print karo.", hint: "max() ya loop se sabse zyada marks wala dhundho.", solutionCode: 'students = [("Aarav", 85), ("Priya", 62), ("Kabir", 45)]\n\ndef topper(data):\n    best = data[0]\n    for s in data:\n        if s[1] > best[1]:\n            best = s\n    return best\n\nprint("Topper:", topper(students))', solutionOutput: "Topper: ('Aarav', 85)" },
      { title: "File Mein Save Karo", problem: "Students ke naam aur grades ek results.txt file mein likho (with block), phir padhkar print karo.", hint: "with open(..., \"w\") mein f-string lines likho, phir \"r\" se padho.", solutionCode: 'students = [("Aarav", 85), ("Priya", 62)]\n\ndef grade(m):\n    return "A" if m >= 90 else "B" if m >= 75 else "C" if m >= 60 else "Fail"\n\nwith open("results.txt", "w") as f:\n    for name, marks in students:\n        f.write(f"{name}: {grade(marks)}\\n")\n\nwith open("results.txt") as f:\n    print(f.read())', solutionOutput: "Aarav: B\nPriya: C" },
    ],
  },
};
