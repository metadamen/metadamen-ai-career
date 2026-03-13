// ─── Additional Aptitude Topics ───────────────────────────────────────────────

export const LCM_HCF_TOPIC = {
  id: "topic-lcm-hcf",
  name: "LCM & HCF",
  lessons: ["What is HCF?", "What is LCM?", "Golden Formula", "Prime Factorization Method", "Division Method", "Key Shortcuts"],
  nextTopic: { label: "Boats & Streams", scrollId: "topic-boats-streams" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – What is HCF & LCM?",
      body: `Calm mind rakho — HCF aur LCM khud samajh mein aa jaayenge. 🧘

🔹 HCF (Highest Common Factor):
   HCF = Largest number that divides two or more numbers completely.

👉 Example: Numbers 12 and 18
   Factors of 12 → 1, 2, 3, 4, 6, 12
   Factors of 18 → 1, 2, 3, 6, 9, 18
   ✅ HCF = 6

🔹 LCM (Least Common Multiple):
   LCM = Smallest number that is a multiple of all given numbers.

👉 Example: 4 and 6
   Multiples of 4 → 4, 8, 12, 16...
   Multiples of 6 → 6, 12, 18...
   ✅ LCM = 12

🧠 MathGenZ AI Tip: HCF ≤ smallest number, LCM ≥ largest number. Always check!`,
    },
    {
      title: "📘 Lesson 2 – Golden Formula ⭐",
      body: `📌 Most Important Formula:
   For two numbers a and b:
   
   LCM × HCF = a × b

👉 Example: a=12, b=18
   HCF = 6, LCM should be?
   LCM = (12 × 18) / 6 = 216/6 = 36 ✅

📌 If one number is missing:
   Other number = (LCM × HCF) / Known number

👉 HCF = 12, LCM = 180, one number = 36
   Other = (180 × 12) / 36 = 2160/36 = 60

⭐ This formula appears in 80% of placement questions!

🧠 MathGenZ AI Tip: Product of two numbers = HCF × LCM. Memorize this!`,
    },
    {
      title: "📘 Lesson 3 – Prime Factorization Method",
      body: `📌 Method:
   Break numbers into prime factors
   HCF → common primes with LOWEST power
   LCM → all primes with HIGHEST power

👉 Example: 18 and 24
   18 = 2¹ × 3²
   24 = 2³ × 3¹

   HCF = 2¹ × 3¹ = 6
   LCM = 2³ × 3² = 72

👉 Verification: 6 × 72 = 432 = 18 × 24 ✅

📌 For 3 numbers:
   HCF = lowest power of ALL common primes
   LCM = highest power of ALL primes present

👉 Find LCM of 12, 18, 24:
   12 = 2² × 3
   18 = 2 × 3²
   24 = 2³ × 3
   LCM = 2³ × 3² = 72

🧠 MathGenZ AI Tip: Write prime factorization clearly. It prevents errors!`,
    },
    {
      title: "📘 Lesson 4 – Shortcuts & Word Problem Types",
      body: `🔹 Key Shortcuts:
✅ Co-prime numbers → HCF = 1
✅ One divides other → HCF = smaller, LCM = larger
✅ HCF always divides LCM exactly

📌 Fraction Rules:
   HCF of fractions = HCF of numerators / LCM of denominators
   LCM of fractions = LCM of numerators / HCF of denominators

📌 Common Placement Problem Types:

1️⃣ "Find greatest number dividing a, b, c leaving same remainder r"
   → HCF of (a−b), (b−c), (a−c)

👉 Greatest number dividing 305, 915, 1830 leaving same remainder
   → HCF(915−305, 1830−915, 1830−305)
   → HCF(610, 915, 1525) = 305

2️⃣ "Smallest number divisible by a, b, c" → LCM of a, b, c

3️⃣ "Smallest number when divided by a, b, c leaves remainder r"
   → LCM(a,b,c) + r

👉 Divided by 8,12,15 leaves remainder 2: LCM(8,12,15)+2 = 120+2 = 122

🧠 MathGenZ AI Tip: Word problems = pattern recognition. Read carefully!`,
    },
  ],
  questions: [
    { q: "Find HCF of 12 and 16.", options: ["2", "3", "4", "6"], answer: 2 },
    { q: "Find LCM of 5 and 7.", options: ["25", "30", "35", "40"], answer: 2 },
    { q: "LCM × HCF = ? for numbers 12 and 18.", options: ["180", "200", "216", "240"], answer: 2 },
    { q: "HCF of 48 and 72 is:", options: ["12", "18", "24", "36"], answer: 2 },
    { q: "Find smallest number divisible by 6, 8 and 12.", options: ["24", "36", "48", "72"], answer: 0 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions (Accenture / CTS / HCL)",
      difficulty: "Medium",
      questions: [
        { q: "Find LCM of 12 and 18.", options: ["24", "30", "36", "72"], answer: 2 },
        { q: "Find HCF of 24 and 36.", options: ["6", "8", "10", "12"], answer: 3 },
        { q: "LCM of 8, 12, 16.", options: ["24", "36", "48", "96"], answer: 2 },
        { q: "HCF of 45 and 75.", options: ["5", "10", "15", "25"], answer: 2 },
        { q: "HCF = 6, LCM = 84. Find product of numbers.", options: ["504", "520", "540", "560"], answer: 0 },
        { q: "LCM of 14 and 21.", options: ["21", "28", "35", "42"], answer: 3 },
        { q: "HCF of 96 and 128.", options: ["16", "24", "32", "48"], answer: 2 },
        { q: "Smallest number divisible by 6, 8 and 12.", options: ["24", "36", "48", "72"], answer: 0 },
        { q: "Greatest number dividing 60 and 90 exactly.", options: ["15", "18", "20", "30"], answer: 3 },
        { q: "LCM of 15, 20 and 30.", options: ["30", "45", "60", "90"], answer: 2 },
        { q: "HCF of 81 and 108.", options: ["9", "18", "27", "36"], answer: 2 },
        { q: "LCM of 16 and 24.", options: ["32", "48", "64", "96"], answer: 1 },
        { q: "HCF of 63 and 84.", options: ["7", "14", "21", "28"], answer: 2 },
        { q: "Two numbers HCF = 5 and LCM = 150. Product?", options: ["600", "650", "700", "750"], answer: 3 },
        { q: "Smallest number divisible by 9 and 12.", options: ["27", "30", "36", "48"], answer: 2 },
        { q: "HCF of 98 and 56.", options: ["7", "14", "21", "28"], answer: 1 },
        { q: "LCM of 18 and 30.", options: ["54", "60", "72", "90"], answer: 3 },
        { q: "Greatest number dividing 135 and 225.", options: ["15", "25", "30", "45"], answer: 3 },
        { q: "LCM of 25 and 40.", options: ["100", "150", "200", "250"], answer: 2 },
        { q: "HCF of 144 and 180.", options: ["18", "24", "36", "48"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Level – 20 Questions (Placement Style)",
      difficulty: "Hard",
      questions: [
        { q: "Two numbers HCF = 12, LCM = 240. One number = 48. Other?", options: ["48", "54", "60", "72"], answer: 2 },
        { q: "Largest number dividing 305, 915 and 1830 leaving same remainder.", options: ["153", "203", "305", "610"], answer: 2 },
        { q: "Smallest number divided by 8, 12 and 15 leaving remainder 3.", options: ["120", "123", "125", "128"], answer: 1 },
        { q: "Three bells ring at 10, 15 and 20 minutes. When ring together again?", options: ["30 min", "45 min", "60 min", "90 min"], answer: 2 },
        { q: "Product of two numbers = 1800, HCF = 15. Find LCM.", options: ["100", "110", "120", "150"], answer: 2 },
        { q: "Find least number divisible by 12, 15 and 20.", options: ["40", "50", "60", "80"], answer: 2 },
        { q: "Greatest number dividing 185, 555 and 925 exactly.", options: ["5", "37", "100", "185"], answer: 1 },
        { q: "Two numbers in ratio 3:5, HCF = 15. Find the numbers.", options: ["30, 50", "45, 75", "60, 100", "15, 25"], answer: 1 },
        { q: "Smallest number leaving remainder 1 when divided by 5, 6 and 7.", options: ["200", "201", "210", "211"], answer: 3 },
        { q: "LCM of two numbers = 660, HCF = 6. Find the numbers.", options: ["60, 66", "66, 110", "110, 132", "44, 90"], answer: 1 },
        { q: "Greatest number dividing 100, 120 and 140 leaving same remainder.", options: ["10", "15", "20", "25"], answer: 2 },
        { q: "Least number divisible by 16, 24 and 36.", options: ["108", "144", "162", "216"], answer: 1 },
        { q: "Ratio of LCM to HCF of 18 and 24.", options: ["4:1", "6:1", "8:1", "12:1"], answer: 0 },
        { q: "Two numbers differ by 24. HCF = 12, LCM = 360. Find numbers.", options: ["24, 60", "36, 60", "48, 72", "24, 48"], answer: 1 },
        { q: "Largest number dividing 403, 527 and 713 leaving same remainder.", options: ["62", "60", "124", "31"], answer: 0 },
        { q: "LCM of three numbers = 120. Two are 24 and 40. Find third.", options: ["10", "12", "15", "20"], answer: 2 },
        { q: "Smallest number when divided by 9, 12 and 18 leaves remainder 5.", options: ["31", "37", "41", "47"], answer: 1 },
        { q: "HCF = 8, one number = 56, LCM = 168. Other number?", options: ["16", "20", "24", "32"], answer: 2 },
        { q: "Greatest number dividing 234, 312 and 390.", options: ["26", "36", "52", "78"], answer: 3 },
        { q: "Least number exactly divisible by 6, 10, 15 and 20.", options: ["30", "40", "50", "60"], answer: 3 },
      ]
    }
  ]
};

export const BOATS_STREAMS_TOPIC = {
  id: "topic-boats-streams",
  name: "Boats & Streams",
  lessons: ["Basic Definitions", "Core Formulas", "Finding Boat & Stream Speed", "Distance-Time Problems", "Shortcut Strategies"],
  nextTopic: { label: "Divisibility Rules", scrollId: "topic-divisibility" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – Core Concepts & Formulas",
      body: `Calm mind rakho — boats & streams khud flow ho jaayenge. 🧘

🔹 3 Key Speeds:
   B = Speed of Boat in Still Water
   S = Speed of Stream
   DS = Downstream Speed (Boat + Stream)
   US = Upstream Speed (Boat – Stream)

📌 Core Formulas:
   Downstream = B + S   (going WITH the current — FASTER)
   Upstream   = B – S   (going AGAINST current — SLOWER)

📌 Reverse Formulas:
   Boat Speed   = (DS + US) / 2
   Stream Speed = (DS – US) / 2

👉 Example:
   Boat speed = 20 km/h, Stream = 4 km/h
   DS = 20 + 4 = 24 km/h
   US = 20 – 4 = 16 km/h

👉 Reverse Example:
   DS = 30 km/h, US = 20 km/h
   Boat speed   = (30+20)/2 = 25 km/h
   Stream speed = (30−20)/2 = 5 km/h

🧠 MathGenZ AI Tip: DS always faster than US. If DS < US → there's an error in the problem!`,
    },
    {
      title: "📘 Lesson 2 – Distance-Time Problems",
      body: `📌 Key Formulas:
   Time = Distance / Speed

   Downstream: T = D / (B+S)
   Upstream:   T = D / (B−S)

👉 Example 1:
   Boat speed = 15 km/h, stream = 3 km/h
   Find time for 36 km upstream:
   US = 15 – 3 = 12 km/h
   Time = 36/12 = 3 hours

👉 Example 2:
   A boat covers 48 km downstream in 2 hours.
   DS = 48/2 = 24 km/h

📌 Round Trip Formula:
   Total time = (D/DS) + (D/US)

👉 Round trip 60 km: DS=20, US=15
   Total time = 60/20 + 60/15 = 3 + 4 = 7 hours

🧠 MathGenZ AI Tip: Time problems = always write DS and US first, then divide!`,
    },
    {
      title: "📘 Lesson 3 – Shortcut Strategies",
      body: `📌 MetaMentor Shortcut:
   Speed ∝ 1/Time (for same distance)

   If time ratio DS:US = a:b
   → Speed ratio US:DS = a:b (swap it!)

📌 When boat speed = twice stream speed:
   DS = 3S, US = S → DS:US = 3:1

📌 Finding boat speed from time ratio:
   If downstream time = t₁, upstream time = t₂, same distance d:
   DS = d/t₁, US = d/t₂
   Boat speed = (d/t₁ + d/t₂)/2

📌 Common Placement Patterns:
✅ "Boat covers X km in Y hours. Find DS/US" → speed = X/Y
✅ "DS = x, US = y. Find boat/stream speed" → average/difference
✅ "Same distance, different times" → set up distance equations

🧠 MathGenZ AI Closing Tip:
DS = B+S, US = B−S → Boat = avg, Stream = half-diff
Master this and every boats question is solvable in 30 seconds!`,
    },
  ],
  questions: [
    { q: "Boat speed = 20 km/h, stream = 4 km/h. Downstream speed?", options: ["20", "22", "24", "26"], answer: 2 },
    { q: "DS = 30, US = 20. Boat speed?", options: ["20", "25", "28", "30"], answer: 1 },
    { q: "DS = 30, US = 20. Stream speed?", options: ["3", "4", "5", "6"], answer: 2 },
    { q: "Boat covers 60 km downstream in 3 hours. DS?", options: ["15", "18", "20", "22"], answer: 2 },
    { q: "Boat speed = 15 km/h, stream = 3 km/h. Upstream speed?", options: ["10", "12", "14", "16"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "DS = 36, US = 24. Find boat speed.", options: ["25", "28", "30", "32"], answer: 2 },
        { q: "Boat travels 48 km downstream in 2h, returns in 3h. Find boat speed.", options: ["10", "12", "14", "16"], answer: 1 },
        { q: "Stream speed is 25% of boat speed = 20 km/h. Find DS.", options: ["22", "24", "25", "28"], answer: 2 },
        { q: "Boat takes 4h upstream for 40 km. Stream speed = 2 km/h. Find boat speed.", options: ["10", "11", "12", "13"], answer: 1 },
        { q: "DS = 32, US = 20. Difference between boat and stream speed?", options: ["6", "8", "10", "12"], answer: 0 },
        { q: "Boat speed = 3× stream speed. US = 12 km/h. Find DS.", options: ["18", "20", "22", "24"], answer: 3 },
        { q: "A boat travels 60 km downstream and 60 km upstream in 8 hours. DS = 20 km/h. Find US.", options: ["10", "12", "14", "16"], answer: 1 },
        { q: "Boat speed = 18 km/h, stream = 6 km/h. Total time for 72 km round trip?", options: ["7h", "8h", "9h", "10h"], answer: 1 },
        { q: "DS = 45, US = 15. Find boat speed.", options: ["25", "28", "30", "32"], answer: 2 },
        { q: "A boat 30 km upstream in 3h. Stream = 5 km/h. Find boat speed.", options: ["12", "14", "15", "16"], answer: 2 },
        { q: "Boat speed = 24 km/h. Stream is 1/6 of boat speed. Find US.", options: ["18", "20", "21", "22"], answer: 1 },
        { q: "DS = 28, US = 20. Find stream speed.", options: ["3", "4", "5", "6"], answer: 1 },
        { q: "Boat speed is twice stream speed. DS = 18 km/h. Find boat speed.", options: ["10", "11", "12", "14"], answer: 2 },
        { q: "A boat takes 4h upstream for 64 km. Upstream speed?", options: ["14", "16", "18", "20"], answer: 1 },
        { q: "Boat speed 30 km/h, stream 10 km/h. Ratio DS:US?", options: ["2:1", "3:1", "4:1", "3:2"], answer: 0 },
        { q: "Boat covers 90 km downstream in 3 hours. DS?", options: ["25", "28", "30", "35"], answer: 2 },
        { q: "DS = 35, US = 25. Find boat speed.", options: ["28", "30", "32", "35"], answer: 1 },
        { q: "Stream speed = 7 km/h, boat speed = 21 km/h. Find US.", options: ["10", "12", "14", "16"], answer: 2 },
        { q: "DS = 50, US = 30. Find stream speed.", options: ["8", "9", "10", "12"], answer: 2 },
        { q: "Boat speed = 16 km/h, stream = 4 km/h. Time for 40 km upstream?", options: ["3h", "3.5h", "4h", "4.5h"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Level – 20 Questions",
      difficulty: "Hard",
      questions: [
        { q: "A boat covers 80 km downstream in 4h and 80 km upstream in 8h. Find boat speed.", options: ["12", "14", "15", "16"], answer: 2 },
        { q: "DS:US = 5:3. Stream speed = 4 km/h. Find boat speed.", options: ["14", "16", "18", "20"], answer: 1 },
        { q: "Boat exceeds stream by 12 km/h. DS = 36. Find US.", options: ["10", "12", "14", "16"], answer: 1 },
        { q: "Time upstream is double downstream for same distance. Find ratio B:S.", options: ["2:1", "3:1", "3:2", "4:1"], answer: 1 },
        { q: "Boat 150 km downstream in 5h, returns in 10h. Find stream speed.", options: ["5 km/h", "7.5 km/h", "10 km/h", "12 km/h"], answer: 1 },
        { q: "DS – US = 10, boat speed = 25. Find stream speed.", options: ["3", "4", "5", "6"], answer: 2 },
        { q: "Boat 120 km upstream in 10h. Stream = 3 km/h. Find boat speed.", options: ["12", "13", "14", "15"], answer: 3 },
        { q: "DS = 48, US = 32. Find boat speed.", options: ["36", "38", "40", "42"], answer: 2 },
        { q: "Boat speed = 40 km/h. US = 30 km/h. Find stream speed.", options: ["5", "8", "10", "12"], answer: 2 },
        { q: "Average speed for equal DS and US trip = 24 km/h. DS = 30. Find US.", options: ["18", "20", "22", "24"], answer: 1 },
        { q: "Stream is 20% of boat speed. DS = 36 km/h. Find boat speed.", options: ["25", "28", "30", "35"], answer: 2 },
        { q: "Boat 90 km downstream and 60 km upstream in 6h. DS = 30. Find US.", options: ["16", "18", "20", "24"], answer: 2 },
        { q: "DS:US = 7:5, difference is 8 km/h. Find boat speed.", options: ["28", "30", "32", "36"], answer: 0 },
        { q: "Boat takes 3h downstream and 5h upstream for 45 km. Find stream speed.", options: ["1", "2", "3", "4"], answer: 2 },
        { q: "Boat = 28 km/h, stream = 4 km/h. Total time for 64 km round trip?", options: ["4.27h", "4.5h", "5h", "5.33h"], answer: 0 },
        { q: "DS = 54, US = 36. Find stream speed.", options: ["7", "8", "9", "10"], answer: 2 },
        { q: "Boat 70 km upstream in 7h. DS = 20 km/h. Find boat speed.", options: ["12", "14", "15", "16"], answer: 2 },
        { q: "Stream = 5 km/h. US = 15. Find DS.", options: ["22", "24", "25", "28"], answer: 2 },
        { q: "Boat speed is twice stream speed. DS = 24. Find boat speed.", options: ["12", "14", "16", "18"], answer: 2 },
        { q: "DS = 42, US = 28. Find boat speed.", options: ["32", "35", "36", "38"], answer: 1 },
      ]
    }
  ]
};

export const DIVISIBILITY_TOPIC = {
  id: "topic-divisibility",
  name: "Divisibility Rules",
  lessons: ["Basic Division Concepts", "Divisibility Shortcuts", "Remainder Rules", "LCM & HCF Connection", "Practice Tricks"],
  nextTopic: { label: "Remainder Rules", scrollId: "topic-remainder" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – Division Basics",
      body: `Calm mind rakho — division rules khud yaad ho jaayenge. 🧘

🔹 Division Formula:
   Dividend = Divisor × Quotient + Remainder

📌 Terms:
   Dividend = Number to be divided
   Divisor  = Number by which we divide
   Quotient = Result (whole number part)
   Remainder = Leftover (always < Divisor)

👉 Example: 17 ÷ 5
   17 = 5 × 3 + 2
   Quotient = 3, Remainder = 2

📌 Remainder Rules:
   (a + b) ÷ n → Remainder = (rem_a + rem_b) mod n
   (a × b) ÷ n → Remainder = (rem_a × rem_b) mod n

🧠 MathGenZ AI Tip: Remainder is always between 0 and (Divisor − 1)!`,
    },
    {
      title: "📘 Lesson 2 – Divisibility Shortcuts ⭐",
      body: `📌 Must-Know Divisibility Rules:

By 2  → Last digit is even (0, 2, 4, 6, 8)
By 3  → Sum of digits divisible by 3
By 4  → Last TWO digits divisible by 4
By 5  → Last digit is 0 or 5
By 6  → Divisible by BOTH 2 AND 3
By 8  → Last THREE digits divisible by 8
By 9  → Sum of digits divisible by 9
By 10 → Last digit is 0
By 11 → Alternating sum of digits divisible by 11

👉 Is 12345 divisible by 3?
   Sum = 1+2+3+4+5 = 15 → 15÷3 = 5 ✅ Yes

👉 Is 4356 divisible by 11?
   Alternating sum = 4−3+5−6 = 0 ✅ Yes (0 divisible by 11)

👉 Is 328 divisible by 8?
   Last 3 digits = 328 → 328÷8 = 41 ✅ Yes

🧠 MathGenZ AI Tip: By 6 = check 2 AND 3. Both conditions must pass!`,
    },
    {
      title: "📘 Lesson 3 – Quick Tips for Placement",
      body: `📌 Common Placement Patterns:

1️⃣ "Which number is divisible by X?" → Apply shortcut
2️⃣ "Find remainder of a + b when divided by n" → Add remainders mod n
3️⃣ "Is X divisible by both A and B?" → Check LCM(A,B)

📌 Special Division Tricks:
   Divisible by both 2 & 3 → divisible by 6
   Divisible by both 3 & 4 → divisible by 12
   Divisible by both 5 & 2 → divisible by 10

📌 Sum Remainder Shortcut:
   Remainder of (125 + 432) ÷ 7:
   125 ÷ 7 = 17 rem 6
   432 ÷ 7 = 61 rem 5
   Total remainder = (6+5) mod 7 = 11 mod 7 = 4

🧠 MathGenZ AI Quick Tips:
✅ By 9: digit sum trick is fastest
✅ By 11: alternating sum (odd positions − even positions)
✅ By 4 and 8: only check last 2/3 digits — rest doesn't matter!`,
    },
  ],
  questions: [
    { q: "Find remainder when 125 is divided by 7.", options: ["1", "2", "3", "4"], answer: 3 },
    { q: "Is 432 divisible by 3?", options: ["Yes", "No", "Can't say", "Depends"], answer: 0 },
    { q: "Which is divisible by 11? 4356?", options: ["Yes", "No", "Maybe", "Only if even"], answer: 0 },
    { q: "Remainder when 350 ÷ 9?", options: ["1", "2", "3", "4"], answer: 1 },
    { q: "576 ÷ 8 → remainder?", options: ["0", "1", "2", "4"], answer: 0 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "HCF of 36 & 60.", options: ["9", "10", "12", "18"], answer: 2 },
        { q: "LCM of 12 & 18.", options: ["24", "30", "36", "72"], answer: 2 },
        { q: "Remainder when 725 ÷ 12.", options: ["1", "2", "3", "5"], answer: 3 },
        { q: "HCF of 48, 64, 80.", options: ["8", "12", "16", "24"], answer: 2 },
        { q: "LCM of 9, 12, 15.", options: ["90", "120", "150", "180"], answer: 3 },
        { q: "245 ÷ 13 → remainder?", options: ["11", "12", "13", "10"], answer: 0 },
        { q: "HCF of 56 & 98.", options: ["7", "12", "14", "21"], answer: 2 },
        { q: "LCM of 14 & 20.", options: ["70", "120", "140", "280"], answer: 2 },
        { q: "Remainder when 1001 ÷ 13.", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "Is 2520 divisible by 12?", options: ["Yes", "No", "Maybe", "Depends"], answer: 0 },
        { q: "HCF of 81, 108, 144.", options: ["9", "18", "27", "36"], answer: 2 },
        { q: "LCM of 15, 25, 40.", options: ["100", "150", "200", "300"], answer: 2 },
        { q: "137 ÷ 7 → remainder?", options: ["2", "3", "4", "5"], answer: 0 },
        { q: "HCF & LCM of 24 & 36: HCF = ?", options: ["6", "8", "10", "12"], answer: 3 },
        { q: "987 ÷ 11 → remainder?", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "Is 490 divisible by 14?", options: ["Yes", "No", "Maybe", "Depends"], answer: 0 },
        { q: "Remainder when 9999 ÷ 13.", options: ["1", "3", "5", "7"], answer: 1 },
        { q: "LCM of 8, 12, 20.", options: ["60", "90", "120", "240"], answer: 2 },
        { q: "HCF of 120 & 180.", options: ["30", "40", "60", "90"], answer: 2 },
        { q: "567 ÷ 9 → remainder?", options: ["0", "1", "2", "3"], answer: 0 },
      ]
    },
    {
      label: "🔴 Expert Level – 20 Questions",
      difficulty: "Hard",
      questions: [
        { q: "When 12345 ÷ 13, remainder?", options: ["1", "3", "5", "7"], answer: 1 },
        { q: "Remainder when 987654 ÷ 11.", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "Number divided by 6 gives remainder 4. Number + 5 ÷ 6 → remainder?", options: ["1", "2", "3", "4"], answer: 2 },
        { q: "HCF & LCM of 72, 120, 180. HCF = ?", options: ["6", "12", "18", "36"], answer: 2 },
        { q: "Two numbers HCF = 12, LCM = 180. Product?", options: ["1960", "2000", "2160", "2400"], answer: 2 },
        { q: "LCM of 36, 48, 60.", options: ["120", "240", "360", "720"], answer: 2 },
        { q: "Find HCF of 96, 144, 180.", options: ["6", "8", "12", "18"], answer: 2 },
        { q: "A number gives remainder 5 when ÷ 7 and 3 when ÷ 5. Smallest such number?", options: ["26", "33", "40", "47"], answer: 1 },
        { q: "Remainder when 54321 ÷ 7.", options: ["1", "2", "3", "4"], answer: 3 },
        { q: "Find LCM of 18, 24, 30.", options: ["120", "180", "240", "360"], answer: 2 },
        { q: "Find HCF of 96, 144, 180.", options: ["6", "12", "18", "24"], answer: 2 },
        { q: "Number: remainder 2 when ÷ 3, 3 when ÷ 4, 1 when ÷ 5. Find smallest.", options: ["11", "51", "59", "71"], answer: 2 },
        { q: "When 12^100 ÷ 13, remainder?", options: ["0", "1", "11", "12"], answer: 1 },
        { q: "Remainder of 1! + 2! + ... + 10! when ÷ 7?", options: ["4", "5", "6", "7"], answer: 1 },
        { q: "Find remainder when 456789 ÷ 9.", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "How many 5-digit numbers from digits 1-7 (no repetition) divisible by 5?", options: ["120", "240", "360", "480"], answer: 2 },
        { q: "Greatest 4-digit number divisible by 15, 20, 36.", options: ["9720", "9900", "9360", "9180"], answer: 1 },
        { q: "If product of two numbers = 2025 and HCF = 9, how many unordered pairs?", options: ["1", "2", "3", "4"], answer: 0 },
        { q: "Find the number of trailing zeros in 100!.", options: ["20", "22", "24", "25"], answer: 2 },
        { q: "Highest power of 3 in 100!.", options: ["44", "46", "48", "50"], answer: 2 },
      ]
    }
  ]
};

export const REMAINDER_TOPIC = {
  id: "topic-remainder",
  name: "Remainder Rules",
  lessons: ["Division & Remainder Basics", "Remainder Addition Rule", "Remainder Multiplication Rule", "Power Remainder (Cyclicity)", "Placement Tricks"],
  nextTopic: { label: "Digital Sum", scrollId: "topic-digital-sum" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – Remainder Basics & Rules",
      body: `Calm mind rakho — remainders khud dikh jaayenge. 🧘

🔹 Dividend = Divisor × Quotient + Remainder

📌 Core Remainder Properties:
   Remainder is always ≥ 0 and < Divisor

📌 Addition Rule:
   (a + b) mod n = ((a mod n) + (b mod n)) mod n

👉 (125 + 432) mod 7:
   125 mod 7 = 6
   432 mod 7 = 5
   Sum = (6 + 5) mod 7 = 11 mod 7 = 4

📌 Multiplication Rule:
   (a × b) mod n = ((a mod n) × (b mod n)) mod n

👉 (23 × 45) mod 7:
   23 mod 7 = 2
   45 mod 7 = 3
   Product = (2 × 3) mod 7 = 6 mod 7 = 6

🧠 MathGenZ AI Tip: Break big numbers into remainders first, then operate!`,
    },
    {
      title: "📘 Lesson 2 – Power Remainder (Cyclicity) ⭐",
      body: `📌 Power Remainder:
   aⁿ mod m = ((a mod m)ⁿ) mod m

📌 Cyclicity Shortcut:
   Powers of numbers repeat in cycles. Find the cycle length!

👉 Powers of 7 mod 6:
   7¹ mod 6 = 1
   7² mod 6 = 1
   Always 1! So 7¹⁰⁰ mod 6 = 1

👉 Find remainder when 3⁸ ÷ 7:
   3¹ = 3, 3² = 9≡2, 3³ = 27≡6, 3⁴ = 81≡4, 3⁵≡5, 3⁶≡1 (cycle = 6)
   8 ÷ 6 = rem 2 → 3⁸ ≡ 3² = 9 mod 7 = 2

📌 Shortcut for 9 and 11:
   Remainder with 9 = digit sum mod 9
   Remainder with 11 = alternating sum mod 11

👉 87654 mod 9:
   8+7+6+5+4 = 30 → 3+0 = 3 ✅

🧠 MathGenZ AI Tip: For large powers, find the cycle length of (base mod divisor)!`,
    },
    {
      title: "📘 Lesson 3 – Chinese Remainder Theorem (Placement Level)",
      body: `📌 Finding number from multiple remainders:

"Find smallest number leaving remainder r₁ when ÷ a, r₂ when ÷ b"

Step 1: List numbers with remainder r₁ when ÷ a
Step 2: From that list, find which also gives r₂ when ÷ b

👉 Remainder 4 when ÷ 7, remainder 3 when ÷ 5:
   Numbers giving rem 4 when ÷ 7: 4, 11, 18, 25, 32, 39...
   Check: 4÷5=rem4❌, 11÷5=rem1❌, 18÷5=rem3✅
   Answer = 18

📌 Common Placement Type:
   "Find remainder when 54321 ÷ 7"
   → Just do the division: 54321 ÷ 7 = 7760 rem 1

📌 Pattern for 2ⁿ mod 9:
   2,4,8,7,5,1 (cycle 6)
   
📌 Wilson's Theorem:
   (p-1)! ≡ -1 (mod p) for prime p
   
🧠 MathGenZ AI Tip: For exam, just calculate directly for small numbers. Cyclicity for large powers!`,
    },
  ],
  questions: [
    { q: "Find remainder when 125 ÷ 7.", options: ["1", "2", "3", "4"], answer: 3 },
    { q: "432 ÷ 5 → remainder?", options: ["1", "2", "3", "4"], answer: 1 },
    { q: "789 ÷ 9 → remainder (use digit sum)?", options: ["0", "1", "2", "3"], answer: 0 },
    { q: "Find remainder when 7^5 ÷ 5.", options: ["0", "1", "2", "3"], answer: 2 },
    { q: "Find remainder when 3^8 ÷ 7.", options: ["1", "2", "3", "4"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "Remainder when 725 ÷ 12.", options: ["1", "3", "5", "7"], answer: 2 },
        { q: "245 ÷ 13 → remainder?", options: ["11", "12", "9", "10"], answer: 0 },
        { q: "Remainder when 1001 ÷ 13.", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "137 ÷ 7 → remainder?", options: ["2", "3", "4", "5"], answer: 0 },
        { q: "987 ÷ 11 → remainder?", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "9999 ÷ 13 → remainder?", options: ["1", "2", "3", "5"], answer: 2 },
        { q: "123456 ÷ 17 → remainder?", options: ["1", "2", "3", "4"], answer: 3 },
        { q: "98765 ÷ 16 → remainder?", options: ["9", "11", "12", "13"], answer: 3 },
        { q: "2345 ÷ 19 → remainder?", options: ["3", "5", "7", "9"], answer: 3 },
        { q: "876 ÷ 14 → remainder?", options: ["1", "2", "4", "6"], answer: 2 },
        { q: "456 ÷ 21 → remainder?", options: ["0", "1", "3", "5"], answer: 0 },
        { q: "7890 ÷ 23 → remainder?", options: ["3", "5", "7", "9"], answer: 2 },
        { q: "5678 ÷ 25 → remainder?", options: ["1", "2", "3", "5"], answer: 2 },
        { q: "1234 ÷ 15 → remainder?", options: ["2", "4", "6", "8"], answer: 1 },
        { q: "987 ÷ 12 → remainder?", options: ["1", "3", "5", "7"], answer: 1 },
        { q: "4321 ÷ 18 → remainder?", options: ["1", "5", "7", "11"], answer: 2 },
        { q: "54321 ÷ 7 → remainder?", options: ["1", "2", "3", "4"], answer: 3 },
        { q: "67890 ÷ 11 → remainder?", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "3456 ÷ 13 → remainder?", options: ["0", "1", "3", "5"], answer: 0 },
        { q: "2345 ÷ 17 → remainder?", options: ["2", "4", "6", "8"], answer: 3 },
      ]
    },
    {
      label: "🔴 Expert Level – 20 Questions",
      difficulty: "Hard",
      questions: [
        { q: "Find remainder when 7^5 ÷ 5.", options: ["0", "1", "2", "3"], answer: 2 },
        { q: "Find remainder when 3^8 ÷ 7.", options: ["1", "2", "3", "4"], answer: 1 },
        { q: "2^10 ÷ 9 → remainder?", options: ["1", "2", "4", "7"], answer: 0 },
        { q: "5^6 ÷ 8 → remainder?", options: ["1", "2", "4", "5"], answer: 0 },
        { q: "Find remainder when sum 125 + 432 + 567 ÷ 7.", options: ["2", "3", "4", "5"], answer: 2 },
        { q: "Remainder when 123 × 456 ÷ 5.", options: ["2", "3", "4", "5"], answer: 0 },
        { q: "A number leaves remainder 4 when ÷ 7 and 3 when ÷ 5. Smallest such number?", options: ["18", "23", "28", "33"], answer: 0 },
        { q: "A number leaves rem 2 when ÷ 3, 3 when ÷ 4, 1 when ÷ 5. Find number.", options: ["11", "51", "59", "71"], answer: 2 },
        { q: "Find remainder when 12^100 ÷ 13.", options: ["0", "1", "11", "12"], answer: 1 },
        { q: "9^25 + 5^20 mod 7?", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "Remainder when 2^150 ÷ 7.", options: ["1", "2", "4", "6"], answer: 0 },
        { q: "Find remainder when 7^100 ÷ 6.", options: ["0", "1", "2", "5"], answer: 1 },
        { q: "Units digit of 7^123.", options: ["1", "3", "7", "9"], answer: 1 },
        { q: "Units digit of 9^125.", options: ["1", "3", "7", "9"], answer: 3 },
        { q: "Remainder when 4^100 ÷ 5.", options: ["0", "1", "2", "4"], answer: 1 },
        { q: "Find remainder when (456 + 789) ÷ 11.", options: ["0", "1", "2", "3"], answer: 0 },
        { q: "Remainder when 100! ÷ 7. (Hint: 7! and above → 0)", options: ["0", "1", "5", "6"], answer: 0 },
        { q: "Find remainder when 25^25 ÷ 26.", options: ["1", "24", "25", "0"], answer: 2 },
        { q: "Units digit of 3^47.", options: ["1", "3", "7", "9"], answer: 1 },
        { q: "Remainder when (7^100 + 3^100) ÷ 4.", options: ["0", "1", "2", "3"], answer: 0 },
      ]
    }
  ]
};

export const DIGITAL_SUM_TOPIC = {
  id: "topic-digital-sum",
  name: "Digital Sum",
  lessons: ["What is Digital Sum?", "Shortcut Method", "Verification Applications", "Unit Digit via Digital Sum", "Placement Tricks"],
  nextTopic: { label: "Simple & Compound Interest", scrollId: "topic-si-ci" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – What is Digital Sum?",
      body: `Calm mind rakho — digital sum ek magic tool hai! 🧘

🔹 Digital Sum = Keep adding digits until one single digit remains.

👉 Find digital sum of 9875:
   9 + 8 + 7 + 5 = 29
   2 + 9 = 11
   1 + 1 = 2
   Digital Sum = 2

⭐ Shortcut Rule:
   Remove 9 or multiples of 9 directly — they don't change digital sum!

👉 Faster: 9875
   Remove 9 → 8 + 7 + 5 = 20
   2 + 0 = 2 ✅ Same answer!

📌 Important Rule:
   If digital sum = 9 → treat as 9 (not 0)

🧠 MathGenZ AI Tip:
   "Digital sum is like casting out 9s — remove 9s and multiples of 9 to simplify fast!"`,
    },
    {
      title: "📘 Lesson 2 – Applications: Verify Calculations",
      body: `📌 Application 1 – Check Multiplication:

Check: 248 × 36 = 8928

Step 1: Digital sum of 248 → 2+4+8=14 → 5
Step 2: Digital sum of 36 → 3+6=9
Step 3: Multiply → 5 × 9 = 45 → 4+5 = 9
Step 4: Digital sum of 8928 → 8+9+2+8=27 → 9
Both = 9 ✅ Correct!

📌 Application 2 – Find Remainders:
   Digital sum gives remainder when divided by 9!

👉 Find remainder when 67845 ÷ 9:
   6+7+8+4+5 = 30 → 3+0 = 3
   Remainder = 3

📌 Digital Sum = 9 means divisible by 9

🧠 MathGenZ AI Tip: Use digital sum to verify answers in exams! Save time by checking instantly.`,
    },
    {
      title: "📘 Lesson 3 – Unit Digit via Digital Sum",
      body: `📌 Find Unit Digit of Powers:

Find unit digit of 7^123:
   Cycle of 7: 7¹=7, 7²=9, 7³=3, 7⁴=1 (cycle = 4)
   123 ÷ 4 → remainder 3
   Unit digit = 3 (same as 7³)

📌 Unit Digit Cycles:
   2: 2,4,8,6 (cycle 4)
   3: 3,9,7,1 (cycle 4)
   4: 4,6 (cycle 2)
   7: 7,9,3,1 (cycle 4)
   8: 8,4,2,6 (cycle 4)
   9: 9,1 (cycle 2)
   0,1,5,6: Always same digit

📌 Digital Sum of Powers:
   Digital sum of 4^n is always 4 or 7 (alternating)
   Digital sum of 9^n = 9 always!
   Digital sum of 1^n = 1 always

🧠 MathGenZ AI Tip: Cyclicity + Digital Sum = your fastest toolkit for unit digit questions!`,
    },
  ],
  questions: [
    { q: "Find digital sum of 5678.", options: ["1", "2", "3", "8"], answer: 1 },
    { q: "Find digital sum of 999.", options: ["0", "9", "18", "27"], answer: 1 },
    { q: "Remainder when 67845 ÷ 9?", options: ["2", "3", "4", "6"], answer: 1 },
    { q: "Check: 234 × 12 = 2808 using digital sum. Correct?", options: ["Yes", "No", "Can't tell", "Need more info"], answer: 0 },
    { q: "Digital sum of 10^100?", options: ["0", "1", "9", "10"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "Find digital sum of 34567 × 89. (Hint: find digit sums then multiply)", options: ["3", "5", "7", "9"], answer: 3 },
        { q: "Check: 246 × 35 = 8610. Digital sum check: Correct?", options: ["Yes", "No", "Maybe", "Depends"], answer: 0 },
        { q: "Find digital sum of 789 × 456.", options: ["4", "5", "7", "9"], answer: 3 },
        { q: "Digital sum of 99999 × 8.", options: ["1", "3", "6", "9"], answer: 3 },
        { q: "Remainder when 67845 ÷ 9.", options: ["0", "3", "6", "9"], answer: 1 },
        { q: "Remainder when 54321 ÷ 9.", options: ["0", "1", "2", "3"], answer: 2 },
        { q: "Digital sum of 8^25.", options: ["1", "2", "4", "8"], answer: 2 },
        { q: "Digital sum of 7^18.", options: ["1", "2", "4", "7"], answer: 0 },
        { q: "Find unit digit of 3^47.", options: ["1", "3", "7", "9"], answer: 1 },
        { q: "Find unit digit of 9^125.", options: ["1", "3", "7", "9"], answer: 3 },
        { q: "Digital sum of 2345 + 6789.", options: ["3", "5", "7", "9"], answer: 3 },
        { q: "Digital sum of 123 × 456.", options: ["3", "5", "6", "9"], answer: 3 },
        { q: "Check: 321 × 14 = 4494. Correct?", options: ["Yes", "No", "Maybe", "Depends"], answer: 0 },
        { q: "Digital sum of 987654.", options: ["3", "6", "7", "9"], answer: 3 },
        { q: "Digital sum of 55555 × 3.", options: ["3", "6", "9", "15"], answer: 1 },
        { q: "Remainder when 88888 ÷ 9.", options: ["2", "4", "6", "8"], answer: 3 },
        { q: "Digital sum of 456 × 99.", options: ["1", "3", "7", "9"], answer: 3 },
        { q: "Unit digit of 6^100.", options: ["0", "1", "4", "6"], answer: 3 },
        { q: "Digital sum of 1234^2.", options: ["1", "2", "4", "7"], answer: 3 },
        { q: "Find digital sum of 1000001.", options: ["1", "2", "3", "4"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert Level – 20 Questions",
      difficulty: "Hard",
      questions: [
        { q: "Digital sum of 123456789.", options: ["3", "6", "9", "27"], answer: 2 },
        { q: "Digital sum of 987654321 × 9.", options: ["0", "9", "18", "27"], answer: 1 },
        { q: "Check: 789 × 123 = 97047. Correct?", options: ["Yes", "No", "Maybe", "Depends"], answer: 0 },
        { q: "Remainder when 987654 ÷ 9.", options: ["0", "1", "3", "6"], answer: 0 },
        { q: "Digital sum of 4^123.", options: ["1", "4", "7", "9"], answer: 2 },
        { q: "Digital sum of 11^25.", options: ["1", "2", "4", "8"], answer: 1 },
        { q: "Digital sum of 22222 × 22222.", options: ["1", "3", "5", "7"], answer: 0 },
        { q: "Unit digit of 8^247.", options: ["2", "4", "6", "8"], answer: 2 },
        { q: "Digital sum of 9999999.", options: ["9", "0", "63", "7"], answer: 0 },
        { q: "Remainder when 456789123 ÷ 9.", options: ["0", "1", "3", "6"], answer: 0 },
        { q: "Check: 456 × 78 = 35568. Correct?", options: ["Yes", "No", "Maybe", "Depends"], answer: 0 },
        { q: "Digital sum of 10^100.", options: ["0", "1", "10", "100"], answer: 1 },
        { q: "Digital sum of 9^99.", options: ["0", "1", "9", "99"], answer: 2 },
        { q: "Digital sum of 345^3.", options: ["3", "6", "9", "27"], answer: 2 },
        { q: "Digital sum of 12345 + 67890.", options: ["3", "6", "9", "27"], answer: 2 },
        { q: "Digital sum of 44444 × 5.", options: ["4", "8", "9", "10"], answer: 1 },
        { q: "Digital sum of 2^50.", options: ["1", "4", "7", "9"], answer: 1 },
        { q: "Unit digit of 7^99.", options: ["1", "3", "7", "9"], answer: 1 },
        { q: "Digital sum of 333333.", options: ["0", "9", "18", "27"], answer: 1 },
        { q: "Digital sum of 1234 × 5678.", options: ["2", "3", "4", "9"], answer: 0 },
      ]
    }
  ]
};

export const SI_CI_TOPIC = {
  id: "topic-si-ci",
  name: "Simple & Compound Interest",
  lessons: ["SI Basics & Formula", "Finding P, R, T from SI", "CI Formula & Calculation", "CI vs SI Difference", "Half-yearly & Quarterly CI"],
  nextTopic: null, // Last topic before mock tests
  lessonContent: [
    {
      title: "📘 Lesson 1 – Simple Interest",
      body: `Calm mind rakho — interest problems khud solve ho jaayenge. 🧘

🔹 Simple Interest (SI):
   Interest is calculated only on the original principal.

📌 Formula:
   SI = (P × R × T) / 100

   P = Principal (initial amount)
   R = Rate per annum (%)
   T = Time in years

📌 Amount Formula:
   A = P + SI

👉 P = ₹1000, R = 5%, T = 2 years:
   SI = (1000 × 5 × 2) / 100 = ₹100
   A = 1000 + 100 = ₹1100

📌 Finding unknowns:
   P = (SI × 100) / (R × T)
   R = (SI × 100) / (P × T)
   T = (SI × 100) / (P × R)

👉 SI = ₹540, P = ₹3000, T = 3 years. Find R:
   R = (540 × 100) / (3000 × 3) = 6%

🧠 MathGenZ AI Tip: SI is LINEAR — no compounding. Always divide by 100!`,
    },
    {
      title: "📘 Lesson 2 – Compound Interest",
      body: `📌 Compound Interest (CI):
   Interest calculated on Principal + Previous Interest each period.

📌 Formula:
   A = P × (1 + R/100)^T
   CI = A − P

👉 P = ₹1000, R = 10%, T = 2 years:
   A = 1000 × (1.1)² = 1000 × 1.21 = ₹1210
   CI = 1210 − 1000 = ₹210

📌 Half-yearly compounding:
   A = P × (1 + R/200)^(2T)
   (Rate halved, time doubled)

📌 Quarterly compounding:
   A = P × (1 + R/400)^(4T)

📌 CI vs SI:
   Same P, R, T: CI > SI always (for T > 1 year)
   Difference for 2 years: CI − SI = P × (R/100)²

👉 P = ₹1000, R = 10%, T = 2:
   CI − SI = 1000 × (0.1)² = ₹10

🧠 MathGenZ AI Tip: CI = exponential growth. Always compute A first, then CI = A − P!`,
    },
    {
      title: "📘 Lesson 3 – Quick Tricks & Shortcuts",
      body: `📌 MathGenZ Quick Tips:

✅ SI for 2 years: SI = 2PR/100 (straightforward)
✅ CI for 2 years: CI = P(R/100)(2 + R/100)
✅ CI for 3 years:
   A = P(1 + R/100)³

📌 Approximate CI for small T:
   Year 1: P × R/100
   Year 2: Previous + (P + prev interest) × R/100

📌 Finding Rate from CI/SI difference:
   For 2 years: rate = √(Difference/P) × 100

📌 Common Placement Questions:
✅ "Find CI/SI and their difference"
✅ "Find rate given difference"
✅ "Amount becomes X in T years, find P or R"
✅ "Half-yearly vs annual compounding comparison"

👉 If amount doubles in 5 years at SI:
   100 = P × R × 5 / 100 → R = 20%

🧠 MathGenZ AI Tip: If amount TRIPLES at SI in T years: 2P = P×R×T/100 → RT=200!`,
    },
  ],
  questions: [
    { q: "P = ₹1000, R = 5%, T = 2 yr. Find SI.", options: ["₹80", "₹90", "₹100", "₹110"], answer: 2 },
    { q: "P = ₹2000, R = 8%, T = 4 yr. Find SI.", options: ["₹580", "₹620", "₹640", "₹680"], answer: 2 },
    { q: "CI on ₹1000 at 10% for 2 yr (annual)?", options: ["₹200", "₹205", "₹210", "₹220"], answer: 2 },
    { q: "SI = ₹540, P = ₹3000, T = 3 yr. Find R.", options: ["4%", "5%", "6%", "7%"], answer: 2 },
    { q: "A sum doubles in 10 years at SI. Rate?", options: ["8%", "10%", "12%", "15%"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "P = ₹2000, R = 10%, T = 3 yr. Find SI.", options: ["₹500", "₹550", "₹600", "₹650"], answer: 2 },
        { q: "P = ₹5000, R = 8%, T = 2 yr. Find SI.", options: ["₹700", "₹750", "₹800", "₹850"], answer: 2 },
        { q: "P = ₹1000, R = 12%, T = 5 yr. Find SI.", options: ["₹550", "₹580", "₹600", "₹650"], answer: 2 },
        { q: "P = ₹2500, R = 10%, T = 4 yr. Find SI.", options: ["₹800", "₹900", "₹1000", "₹1100"], answer: 2 },
        { q: "CI on ₹3000 at 8% for 3 yr, annual compounding?", options: ["₹762", "₹778", "₹794", "₹810"], answer: 1 },
        { q: "CI on ₹4000 at 10% for 2 yr, half-yearly?", options: ["₹820", "₹828", "₹840", "₹862"], answer: 1 },
        { q: "P = ₹1500, R = 15%, T = 2 yr, CI?", options: ["₹477", "₹483", "₹491", "₹498"], answer: 1 },
        { q: "Amount = ₹1210, P = ₹1000, R = 10%, T = 2 yr. CI?", options: ["₹180", "₹200", "₹210", "₹220"], answer: 2 },
        { q: "P = ₹2000, R = 5%, T = 3 yr, CI?", options: ["₹300", "₹310", "₹315", "₹320"], answer: 2 },
        { q: "SI = ₹540, P = ₹3000, T = 3 yr. Find R.", options: ["4%", "5%", "6%", "7%"], answer: 2 },
        { q: "P = ₹1500, R = 10%, T = 3 yr, CI?", options: ["₹441", "₹448", "₹495", "₹500"], answer: 2 },
        { q: "CI on ₹5000 at 6% for 2 yr, quarterly?", options: ["₹600", "₹618", "₹636", "₹660"], answer: 1 },
        { q: "P = ₹4000, R = 10%, T = 2 yr, SI?", options: ["₹700", "₹750", "₹800", "₹850"], answer: 2 },
        { q: "P = ₹2000, R = 12%, T = 2 yr, CI?", options: ["₹497", "₹506", "₹508", "₹511"], answer: 2 },
        { q: "P = ₹2500, R = 8%, T = 4 yr, CI?", options: ["₹740", "₹769", "₹800", "₹840"], answer: 1 },
        { q: "P = ₹3000, R = 10%, T = 2 yr, CI?", options: ["₹600", "₹620", "₹630", "₹660"], answer: 2 },
        { q: "CI > SI by ₹121. P = ₹1000, R = 10%, T = ?", options: ["1 yr", "2 yr", "3 yr", "4 yr"], answer: 1 },
        { q: "P = ₹2000, R = 10%, T = 3 yr, CI?", options: ["₹620", "₹641", "₹662", "₹680"], answer: 1 },
        { q: "P = ₹5000, R = 12%, T = 2 yr, CI?", options: ["₹1200", "₹1240", "₹1272", "₹1300"], answer: 2 },
        { q: "P = ₹1000, R = 10%, T = 2 yr. Difference CI − SI?", options: ["₹5", "₹8", "₹10", "₹12"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Level – 20 Questions",
      difficulty: "Hard",
      questions: [
        { q: "P = ₹1000, R = 10%, T = 2 yr, half-yearly CI?", options: ["₹210", "₹215", "₹221", "₹226"], answer: 2 },
        { q: "P = ₹5000, R = 8%, T = 3 yr, quarterly CI?", options: ["₹1256", "₹1274", "₹1295", "₹1310"], answer: 2 },
        { q: "CI on ₹2000, R = 10%, T = 3 yr, CI?", options: ["₹620", "₹641", "₹662", "₹680"], answer: 1 },
        { q: "Amount = ₹1331, P = ₹1000, R = 10%, T = ?", options: ["2 yr", "3 yr", "4 yr", "5 yr"], answer: 1 },
        { q: "P = ₹5000, CI 10% annually. Amount after 2 yr?", options: ["₹5950", "₹6000", "₹6050", "₹6100"], answer: 2 },
        { q: "CI on ₹1500, R = 12%, T = 2 yr, monthly compounding?", options: ["₹400", "₹406", "₹413", "₹420"], answer: 1 },
        { q: "P = ₹1000, CI > SI by ₹121 in 2 yr. R = ?", options: ["8%", "10%", "11%", "12%"], answer: 2 },
        { q: "P = ₹5000, CI 5% semi-annual, T = 3 yr. Amount?", options: ["₹5795", "₹5850", "₹5948", "₹6000"], answer: 2 },
        { q: "P = ₹2000, R = 10%, T = 2 yr, quarterly CI. CI = ?", options: ["₹428", "₹436", "₹442", "₹450"], answer: 2 },
        { q: "Amount after 3 yr = ₹1331, P = ₹1000. Find R.", options: ["8%", "10%", "12%", "15%"], answer: 1 },
        { q: "P = ₹10000, R = 10%. After 2 yr CI − SI?", options: ["₹80", "₹90", "₹100", "₹110"], answer: 2 },
        { q: "Rate at which ₹2000 becomes ₹2420 in 2 yr at CI?", options: ["8%", "9%", "10%", "12%"], answer: 2 },
        { q: "If P = ₹500, SI for 4 yr = CI for 2 yr (same rate). Find rate.", options: ["40%", "50%", "60%", "80%"], answer: 1 },
        { q: "Amount on ₹8000 for 1.5 yr at 10% p.a. compounded half-yearly.", options: ["₹9200", "₹9240", "₹9261", "₹9300"], answer: 2 },
        { q: "P = ₹1000, R = 10%, T = 3 yr. CI (annual) = ?", options: ["₹300", "₹310", "₹320", "₹331"], answer: 3 },
        { q: "P = ₹4000, R = 5%, T = 2 yr. CI − SI = ?", options: ["₹8", "₹9", "₹10", "₹12"], answer: 2 },
        { q: "Effective annual rate for 10% compounded half-yearly?", options: ["10.1%", "10.25%", "10.5%", "11%"], answer: 1 },
        { q: "Find P if CI for 2 yr at 10% = ₹420.", options: ["₹1900", "₹2000", "₹2100", "₹2200"], answer: 1 },
        { q: "P = ₹2000, T = 2 yr. SI = ₹400. For same P, R, T find CI.", options: ["₹400", "₹410", "₹420", "₹440"], answer: 2 },
        { q: "Amount triples in T years at SI at R = 25%. Find T.", options: ["6 yr", "7 yr", "8 yr", "10 yr"], answer: 2 },
      ]
    }
  ]
};