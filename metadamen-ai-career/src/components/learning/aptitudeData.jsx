// ─── Full Aptitude Curriculum Data ───────────────────────────────────────────
// All topics with rich lessonContent + multi-level practiceSets

// ── Helper: create a "next topic" redirect banner shown after final test ──
// nextTopic: { label, scrollId }

export const RATIO_PROPORTION_TOPIC = {
  name: "Ratio & Proportion",
  lessons: ["What is Ratio", "Proportion & Cross Multiplication", "Types of Proportion", "Compound & Combined Ratios", "Variation & Applications"],
  nextTopic: { label: "Percentage", scrollId: "topic-percentage" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – What is a Ratio?",
      body: `Calm mind rakho — ratios khud set ho jaayenge. 🧘

🔹 Ratio compares two quantities of the same kind.
   Written as a : b or a/b

👉 Example: Boys : Girls = 3 : 2
   Matlab har 3 boys ke liye 2 girls.

🔹 Simplifying Ratio – Smallest form me laao:
   12 : 18 = (÷6) = 2 : 3

📌 Key Rules:
• Ratio is unit-free
• a:b ≠ b:a (order matters!)
• Multiply/divide both by same number → ratio unchanged

📌 Types of Ratios:
• Duplicate Ratio of a:b → a²:b²   e.g. 3:4 → 9:16
• Sub-duplicate Ratio → √a:√b
• Triplicate Ratio → a³:b³
• Inverse Ratio of a:b → b:a

🧠 MathGenZ AI Tip: Ratio unit-free hota hai. Always simplify first!`,
    },
    {
      title: "📘 Lesson 2 – Proportion & Cross Multiplication ⭐",
      body: `🔹 What is Proportion?
   Jab do ratios equal hote hain → Proportion
   a : b :: c : d means a/b = c/d

🔹 Cross Multiplication Rule (Accenture + CTS Favourite!):
   a × d = b × c
   (Product of extremes = Product of means)

👉 Example: Is 2:3 = 8:12 a proportion?
   2 × 12 = 24   and   3 × 8 = 24   ✅ YES

👉 Finding Missing Term:
   3 : x = 12 : 20
   3 × 20 = x × 12 → x = 60/12 = 5

🧠 MathGenZ AI Tip: Cross multiply fast karo — placement me yahi shortcut kaam aata hai!`,
    },
    {
      title: "📘 Lesson 3 – Types of Proportion",
      body: `1️⃣ Mean Proportional:
   b² = a × c  →  b = √(ac)
   Example: Mean proportional between 4 and 16 = √(4×16) = 8

2️⃣ Third Proportional:
   a:b = b:x  →  x = b²/a
   Example: Third proportional to 2 and 6 = 36/2 = 18

3️⃣ Fourth Proportional:
   a:b = c:x  →  x = (b×c)/a
   Example: Fourth proportional to 3, 6, 9 = (6×9)/3 = 18

📌 Continued Proportion: a:b = b:c  →  b² = ac

🧠 MathGenZ AI Tip: Mean proportional = √(product). Easy memory trick!`,
    },
    {
      title: "📘 Lesson 4 – Continued Ratio & Dividing Quantities",
      body: `🔹 Continued Ratio (A:B and B:C → A:B:C):

Step: Make B same using LCM
   A:B = 2:3   and   B:C = 4:5
   LCM of 3 and 4 = 12
   A:B = 8:12   and   B:C = 12:15
   ✅ A:B:C = 8:12:15

🔹 Dividing a Quantity in Ratio:
   If 600 ko 2:3 me divide karna ho:
   Total parts = 2+3 = 5
   First part  = 600 × 2/5 = 240
   Second part = 600 × 3/5 = 360

👉 Extended: ₹1200 in 3:4:5
   Total = 12 parts
   Shares = ₹300, ₹400, ₹500

🧠 MathGenZ AI Tip: Always sum of parts nikalo pehle!`,
    },
    {
      title: "📘 Lesson 5 – Duplicate Ratio & Quick Tips",
      body: `🔹 Duplicate Ratio Shortcut:
   If a:b = 3:4
   → a²:b² = 9:16
   → √a:√b = √3:√4

🔹 MathGenZ AI Quick Tips 🧠:
✅ Ratio unit-free hota hai
✅ Proportion me cross multiply fast karo
✅ Always sum of parts nikaalo pehle
✅ Final answer me ratio simplify zaroor karo
✅ Continued ratio ke liye LCM method use karo

📌 Common Placement Patterns:
• "Divide ₹X in ratio a:b:c" → fraction method
• "A:B = m:n, find A or B" → A = Total × m/(m+n)
• "If A is x% more than B" → ratio approach
• Cross multiply for unknowns in proportion

🧠 Confidence mantra: Ratio simple hai. Practice se speed aayegi!`,
    },
  ],
  questions: [
    { q: "Simplify 10:20.", options: ["1:2", "2:1", "1:4", "4:1"], answer: 0 },
    { q: "If A:B = 3:4 and B:C = 5:6, find A:C.", options: ["5:8", "15:24", "5:6", "3:6"], answer: 1 },
    { q: "Mean proportional between 9 and 25 is:", options: ["15", "17", "34", "225"], answer: 0 },
    { q: "Divide ₹1200 in ratio 3:5:4. Largest share?", options: ["₹300", "₹400", "₹500", "₹600"], answer: 2 },
    { q: "If A:B = 4:5 and B = 25, find A.", options: ["15", "18", "20", "22"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions (Accenture / CTS / HCL)",
      difficulty: "Medium",
      questions: [
        { q: "Divide 600 in ratio 2:3. Smaller share?", options: ["200", "240", "300", "360"], answer: 1 },
        { q: "Divide 1200 in ratio 3:5. Larger share?", options: ["450", "500", "600", "750"], answer: 3 },
        { q: "If A:B = 4:5 and B = 25, find A.", options: ["15", "18", "20", "22"], answer: 2 },
        { q: "Third proportional to 8 and 12?", options: ["16", "18", "24", "32"], answer: 1 },
        { q: "Fourth proportional to 3, 6 and 9?", options: ["12", "15", "18", "21"], answer: 2 },
        { q: "If A:B = 5:7 and A = 35, find B.", options: ["42", "45", "49", "56"], answer: 2 },
        { q: "Divide 900 in ratio 4:5. Larger share?", options: ["400", "450", "500", "540"], answer: 2 },
        { q: "If 3:x = 12:16, find x.", options: ["3", "4", "6", "9"], answer: 1 },
        { q: "Mean proportional between 4 and 16?", options: ["6", "8", "10", "12"], answer: 1 },
        { q: "A:B = 2:3 and B:C = 4:5. Find A:B:C.", options: ["8:12:15", "2:3:5", "4:6:5", "6:8:10"], answer: 0 },
        { q: "Divide 540 in ratio 2:4:5. Smallest share?", options: ["60", "90", "100", "120"], answer: 3 },
        { q: "Salaries of A and B in ratio 3:4. Total = ₹70,000. B's salary?", options: ["₹30,000", "₹35,000", "₹40,000", "₹42,000"], answer: 2 },
        { q: "Fourth proportional to 6, 9 and 12?", options: ["14", "16", "18", "21"], answer: 2 },
        { q: "x:y = 7:9 and x+y = 64. Find x.", options: ["24", "26", "28", "32"], answer: 2 },
        { q: "Divide 1500 in ratio 3:7. Smaller share?", options: ["350", "400", "450", "500"], answer: 2 },
        { q: "A:B = 8:9 and B = 45. Find A.", options: ["35", "36", "40", "42"], answer: 2 },
        { q: "Third proportional to 15 and 20?", options: ["25", "26.67", "28", "30"], answer: 1 },
        { q: "If 5:x = 25:40, find x.", options: ["6", "7", "8", "9"], answer: 2 },
        { q: "Mean proportional between 9 and 25?", options: ["12", "15", "17", "18"], answer: 1 },
        { q: "Divide 840 in ratio 5:7. Larger share?", options: ["390", "420", "450", "490"], trouble: true, options: ["350", "420", "490", "540"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Level – Advanced Ratio Logic",
      difficulty: "Hard",
      questions: [
        { q: "A:B = 3:5. A increases 20%, B decreases 20%. New ratio?", options: ["3:4", "9:10", "18:20", "3:5"], answer: 1 },
        { q: "A:B = 4:7 and B:C = 14:15. Find A:B:C.", options: ["4:7:7.5", "8:14:15", "4:14:15", "2:7:15"], answer: 1 },
        { q: "Two numbers in ratio 2:3. Sum = 100. Larger number?", options: ["40", "50", "60", "70"], answer: 2 },
        { q: "Divide ₹1200 among A,B,C in 3:4:5. C's share?", options: ["₹300", "₹400", "₹500", "₹600"], answer: 2 },
        { q: "Milk:Water = 5:1. Add 6L water. Total milk = 30L. New ratio?", options: ["5:2", "6:2", "5:3", "4:2"], answer: 0 },
        { q: "Sum divided in 2:3:4. C gets ₹360 more than A. Total sum?", options: ["₹1260", "₹1440", "₹1620", "₹1800"], answer: 1 },
        { q: "Boys:Girls = 7:5. 12 girls join → 7:6. Original boys?", options: ["70", "77", "84", "91"], answer: 2 },
        { q: "A:B salaries = 4:5. B earns ₹10,000 more. A's salary?", options: ["₹30,000", "₹35,000", "₹40,000", "₹45,000"], answer: 2 },
        { q: "A:B = 5:6 and B:C = 3:4. Find A:B:C.", options: ["5:6:8", "15:18:24", "10:12:16", "5:6:4"], answer: 1 },
        { q: "Two numbers ratio 7:11. Difference = 20. Larger number?", options: ["55", "66", "77", "88"], answer: 0 },
        { q: "Money divided in 3:5. Difference = ₹400. Total?", options: ["₹1200", "₹1400", "₹1600", "₹1800"], answer: 2 },
        { q: "A,B,C share profit in 2:3:5. Total = ₹50,000. C's share?", options: ["₹20,000", "₹25,000", "₹30,000", "₹35,000"], answer: 1 },
        { q: "Ratio of ages A:B = 3:5. After 10 years, ratio = 5:7. A's age?", options: ["15", "20", "25", "30"], answer: 0 },
        { q: "If a:b = 2:3 and b:c = 2:3, find a:b:c.", options: ["4:6:9", "2:3:6", "4:6:3", "2:6:9"], answer: 0 },
        { q: "Sum of two numbers is 84 and their ratio is 3:4. Smaller number?", options: ["30", "36", "40", "42"], answer: 1 },
        { q: "Compound ratio of 2:3 and 4:5 is:", options: ["6:15", "8:15", "8:8", "6:8"], answer: 1 },
        { q: "A:B = 1:2, B:C = 3:4, C:D = 5:6. Find A:D.", options: ["5:16", "15:48", "1:8", "5:24"], answer: 0 },
        { q: "If x:y = 5:3 and y:z = 4:7, find x:z.", options: ["20:21", "5:7", "15:28", "4:7"], answer: 0 },
        { q: "Ratio of gold to silver in an alloy is 7:3. If total alloy = 100g, gold = ?", options: ["60g", "65g", "70g", "75g"], answer: 2 },
        { q: "Divide ₹2,000 between A and B so that A's share:B's share = 3:2.", options: ["₹1,000", "₹1,100", "₹1,200", "₹1,400"], answer: 2 },
      ]
    }
  ]
};

export const PERCENTAGE_TOPIC = {
  name: "Percentage",
  lessons: ["Percentage Basics", "% Increase & Decrease", "Successive % Change", "Reverse Percentage", "Quick Tricks"],
  nextTopic: { label: "Profit & Loss", scrollId: "topic-profit-loss" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – Percentage Basics",
      body: `🔹 What is Percentage?
   "Per hundred" — out of 100

   Percentage = (Part / Whole) × 100

👉 Example: 25 students out of 100 passed → 25% passed

🔹 Percentage ↔ Fraction ↔ Decimal (Memorize these!):
   50%  = 1/2  = 0.5
   25%  = 1/4  = 0.25
   20%  = 1/5  = 0.2
   10%  = 1/10 = 0.1
   12.5%= 1/8  = 0.125
   33.3%= 1/3  = 0.333

⭐ MathGenZ AI Tip: Yaad rakho ye shortcuts — placement me speed badhegi!`,
    },
    {
      title: "📘 Lesson 2 – Percentage Increase & Decrease",
      body: `🔺 Percentage Increase:
   Increase % = (Increase / Original) × 100

👉 Salary 10,000 → 12,000
   Increase = 2,000
   Increase % = (2000/10000) × 100 = 20%

🔻 Percentage Decrease:
   Decrease % = (Decrease / Original) × 100

👉 Price 500 → 400
   Decrease = 100
   Decrease % = (100/500) × 100 = 20%

📌 Finding new value:
   New = Original × (1 + %/100)  [for increase]
   New = Original × (1 − %/100)  [for decrease]

🧠 MathGenZ AI Tip: Always use original as base (denominator)!`,
    },
    {
      title: "📘 Lesson 3 – Successive Percentage Change ⭐",
      body: `If a value is first changed by a% then by b%:

   Net % = a + b + (ab/100)

👉 Increase 20% then decrease 10%:
   Net % = 20 + (-10) + (20×(-10)/100)
          = 20 - 10 - 2
          = +8%  (8% net increase)

⭐ Accenture favourite formula!

📌 Special Case — Increase then decrease by same %:
   Net % = −(x²/100)  [always a loss!]
👉 Increase 10%, decrease 10% → Net = −1% loss

📌 Multiplying Factors Method (faster):
   1.2 × 0.9 = 1.08 → 8% net increase

🧠 MathGenZ AI Tip: Signs carefully use karo — + for increase, − for decrease`,
    },
    {
      title: "📘 Lesson 4 – Reverse Percentage",
      body: `🔹 Finding Original Value:

If after x% increase, final value = F
   Original = F / (1 + x/100)

If after x% decrease, final value = F
   Original = F / (1 − x/100)

👉 After 25% increase, price = ₹500
   Original = 500 / 1.25 = ₹400

📌 % Relationship between A and B:
   If A is x% more than B:
   B is less than A by = [x/(100+x)] × 100 %

👉 A is 25% more than B → B is (25/125)×100 = 20% less than A

🧠 MathGenZ AI Tip: Reverse percentage = division, not subtraction!`,
    },
    {
      title: "📘 Lesson 5 – Quick Tricks & Profit-Loss Link",
      body: `🔹 MathGenZ Quick Calculation Tricks:
   10% = divide by 10
   5%  = divide by 20
   1%  = divide by 100
   20% = divide by 5
   25% = divide by 4
   50% = divide by 2

📌 Profit-Loss Connection:
   Profit % = (Profit/CP) × 100
   Loss %   = (Loss/CP)   × 100

📌 Population / Growth Problems:
   Final = Initial × (1 + r/100)ⁿ

📌 Exam Tip — Common Question Types:
✅ "x% of y = ?" → direct multiply
✅ "y is what % of x?" → (y/x)×100
✅ "After x% increase, new value = ?" → multiply by (1+x/100)
✅ "Find original before x% increase" → divide by (1+x/100)

🧠 MathGenZ AI Tip: Percentage + Profit-Loss combo questions — practice karo daily!`,
    },
  ],
  questions: [
    { q: "Find 20% of 250.", options: ["40", "50", "60", "55"], answer: 1 },
    { q: "50 is what percent of 200?", options: ["20%", "25%", "30%", "40%"], answer: 1 },
    { q: "Find 25% of 400.", options: ["75", "100", "125", "150"], answer: 1 },
    { q: "If salary increases from 20,000 to 25,000, increase %?", options: ["20%", "25%", "30%", "15%"], answer: 1 },
    { q: "A student scored 360 out of 450. Percentage?", options: ["76%", "78%", "80%", "82%"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions (Accenture / CTS)",
      difficulty: "Medium",
      questions: [
        { q: "A number increased by 20%. Original = 500. New value?", options: ["550", "580", "600", "620"], answer: 2 },
        { q: "Price reduced by 10%. Original = 800. New price?", options: ["700", "720", "740", "760"], answer: 1 },
        { q: "% increase from 400 to 480?", options: ["15%", "18%", "20%", "25%"], answer: 2 },
        { q: "% decrease from 600 to 540?", options: ["8%", "10%", "12%", "15%"], answer: 1 },
        { q: "Score = 360 out of 450. Percentage?", options: ["76%", "78%", "80%", "82%"], answer: 2 },
        { q: "Salary: 20,000 → 25,000. Increase %?", options: ["20%", "25%", "30%", "15%"], answer: 1 },
        { q: "Population: 50,000 → 55,000. Increase %?", options: ["8%", "10%", "12%", "15%"], answer: 1 },
        { q: "Find 12% of 250.", options: ["25", "28", "30", "32"], answer: 2 },
        { q: "40% of a number = 120. Find number.", options: ["250", "280", "300", "320"], answer: 2 },
        { q: "Price increases 25%. By what % reduce to get original?", options: ["15%", "20%", "25%", "30%"], answer: 1 },
        { q: "Find 18% of 600.", options: ["96", "100", "108", "120"], answer: 2 },
        { q: "Marks reduced from 80 to 72. Decrease %?", options: ["8%", "10%", "12%", "15%"], answer: 1 },
        { q: "30% of a number = 90. Find number.", options: ["250", "270", "300", "320"], answer: 2 },
        { q: "Shirt at ₹1000, 10% discount. SP?", options: ["₹850", "₹880", "₹900", "₹920"], answer: 2 },
        { q: "Income increases 15%. Old = 40,000. New income?", options: ["₹44,000", "₹45,000", "₹46,000", "₹48,000"], answer: 2 },
        { q: "20% of x = 50. Find x.", options: ["200", "225", "250", "275"], answer: 2 },
        { q: "Number decreased 25%. Original = 200. Final value?", options: ["130", "140", "150", "160"], answer: 2 },
        { q: "% increase from 120 to 150?", options: ["20%", "25%", "30%", "35%"], answer: 1 },
        { q: "Find 7.5% of 400.", options: ["25", "28", "30", "32"], answer: 2 },
        { q: "200 students, 30% failed. How many passed?", options: ["120", "130", "140", "160"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 1 – Formula + Speed",
      difficulty: "Hard",
      questions: [
        { q: "Number increased 20% then decreased 10%. Net change %?", options: ["+8%", "+10%", "+12%", "+6%"], answer: 0 },
        { q: "Price increased 15% then 5%. Net % change?", options: ["20%", "20.75%", "21.25%", "21%"], answer: 1 },
        { q: "A's salary is 25% more than B. B is what % less than A?", options: ["16%", "20%", "25%", "30%"], answer: 1 },
        { q: "Price increased 40%. By what % reduce to get original?", options: ["25.5%", "27.5%", "28.57%", "30%"], answer: 2 },
        { q: "60% students are boys. Total = 500. Girls?", options: ["150", "175", "200", "250"], answer: 2 },
        { q: "Number increased 10% twice. Net % increase?", options: ["20%", "21%", "22%", "19%"], answer: 1 },
        { q: "35% of a number = 140. Find number.", options: ["350", "380", "400", "420"], answer: 2 },
        { q: "Population decreases 20%. Original = 10,000. Final?", options: ["7,500", "7,800", "8,000", "8,200"], answer: 2 },
        { q: "Find 22.5% of 400.", options: ["80", "85", "90", "95"], answer: 2 },
        { q: "Income increases 10%, expenditure 20%. If income=₹10,000 expenditure=₹8,000, savings change %?", options: ["-20%", "-30%", "-40%", "-50%"], answer: 1 },
        { q: "Sugar price rises 25%. Consumption reduction to keep expense same?", options: ["15%", "18%", "20%", "25%"], answer: 2 },
        { q: "Number increased 30%. By what % decrease to get original?", options: ["20%", "23.08%", "25%", "30%"], answer: 1 },
        { q: "Man spends 60% income. Income increases 20%. % increase in savings?", options: ["40%", "48%", "50%", "55%"], answer: 2 },
        { q: "Pass % = 60. 120 students fail. Total students?", options: ["250", "280", "300", "350"], answer: 2 },
        { q: "A number is 150% of another. Second is what % of first?", options: ["50%", "60%", "66.67%", "75%"], answer: 2 },
        { q: "Net change if increase 10% then decrease 10%?", options: ["-1%", "0%", "+1%", "-2%"], answer: 0 },
        { q: "If A is 20% more than B, B is what % less than A?", options: ["16.67%", "18%", "20%", "25%"], answer: 0 },
        { q: "Two successive discounts 10% and 20%. Equivalent discount?", options: ["28%", "29%", "30%", "32%"], answer: 0 },
        { q: "Income decreases 10%, expenditure increases 20%. If savings = 40% of income before, net change in savings?", options: ["-45%", "-50%", "-55%", "-60%"], answer: 2 },
        { q: "Price of rice increased 25%. To keep expense same, reduce consumption by?", options: ["15%", "18%", "20%", "25%"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 2 – Word Problems / Consulting Pattern",
      difficulty: "Hard",
      questions: [
        { q: "Price of sugar rises 25%. Reduction in consumption to keep expense same?", options: ["15%", "20%", "25%", "30%"], answer: 1 },
        { q: "Number increased 30%. By what % decrease to get original?", options: ["20%", "23.08%", "25%", "30%"], answer: 1 },
        { q: "Man spends 60% income. Income +20%. Find % increase in savings.", options: ["40%", "50%", "60%", "80%"], answer: 1 },
        { q: "Pass % = 60. 120 fail. Total students?", options: ["250", "280", "300", "350"], answer: 2 },
        { q: "Find 45% of 1200.", options: ["480", "500", "520", "540"], answer: 3 },
        { q: "Income = ₹50,000. Spends 80%. Savings?", options: ["₹8,000", "₹9,000", "₹10,000", "₹12,000"], answer: 2 },
        { q: "If 15% of x + 20% of y = 57 and x = 200, find y.", options: ["100", "105", "110", "115"], answer: 1 },
        { q: "A's marks are 20% more than B's. B's marks = 80. A's marks?", options: ["90", "94", "96", "100"], answer: 2 },
        { q: "Tax increased from 12% to 15%. On ₹10,000, increase in tax?", options: ["₹200", "₹250", "₹300", "₹350"], answer: 2 },
        { q: "Net effect: price ↑20%, then ↓20%?", options: ["-2%", "-4%", "0%", "+2%"], answer: 1 },
        { q: "30% of boys + 40% of girls = 200. Boys = 400. Girls = ?", options: ["150", "175", "200", "225"], answer: 1 },
        { q: "After 10% increase and 10% decrease on ₹1000, final value?", options: ["₹990", "₹995", "₹1000", "₹1010"], answer: 0 },
        { q: "Two successive 20% increases. Net % increase?", options: ["40%", "42%", "44%", "48%"], answer: 2 },
        { q: "Score increased from 60 to 75. % increase?", options: ["20%", "22%", "25%", "30%"], answer: 2 },
        { q: "If A = 1.5B, then B is what % of A?", options: ["50%", "60%", "66.67%", "75%"], answer: 2 },
        { q: "Reduction of 20% then increase of 20%. Net?", options: ["-4%", "-2%", "0%", "+4%"], answer: 0 },
        { q: "Population grows 5% p.a. Start = 10,000. After 2 years?", options: ["10,900", "11,000", "11,025", "11,050"], answer: 2 },
        { q: "If 25% of x = 75, find x.", options: ["275", "285", "295", "300"], answer: 3 },
        { q: "Income = ₹40,000. 30% saved. Savings?", options: ["₹10,000", "₹11,000", "₹12,000", "₹14,000"], answer: 2 },
        { q: "Net effect: 20% increase followed by 25% decrease?", options: ["-5%", "-10%", "+5%", "0%"], answer: 0 },
      ]
    }
  ]
};

export const PROFIT_LOSS_TOPIC = {
  name: "Profit & Loss",
  lessons: ["CP, SP & Profit/Loss Basics", "Profit % & Loss % Formulas", "SP from CP with %", "Successive Profit/Loss", "Discount & Marked Price"],
  nextTopic: { label: "Time, Speed & Distance", scrollId: "topic-tsd" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – Basics of Profit & Loss",
      body: `Calm mind rakho — profit aur loss khud samajh mein aa jaayega. 🧘

🔹 Key Concepts:
   CP (Cost Price)  = Price at which item is BOUGHT
   SP (Selling Price) = Price at which item is SOLD

   Profit → SP > CP   →   Profit = SP − CP
   Loss   → SP < CP   →   Loss   = CP − SP

📌 Key Formulas:
   Profit % = (Profit / CP) × 100
   Loss %   = (Loss / CP) × 100

   SP = CP × (1 + Profit%/100)   [when profit]
   SP = CP × (1 − Loss%/100)     [when loss]

🧠 MathGenZ AI Tip: Profit = SP – CP, Loss = CP – SP. This is your mantra!`,
    },
    {
      title: "📘 Lesson 2 – Finding CP from SP",
      body: `📌 Reverse Formulas (Very Important!):
   CP = SP / (1 + P%/100)    [when profit is given]
   CP = SP / (1 − L%/100)    [when loss is given]

👉 SP = ₹500, Profit = 20%. Find CP:
   CP = 500 / 1.20 = ₹416.67

👉 SP = ₹450, Loss = 10%. Find CP:
   CP = 450 / 0.90 = ₹500

📌 Shortcut using multipliers:
   20% profit → multiply by 1.2
   15% loss   → multiply by 0.85
   CP from SP → divide by same multiplier

🧠 MathGenZ AI Tip: SP given + % given → divide to find CP!`,
    },
    {
      title: "📘 Lesson 3 – Successive Profit / Loss",
      body: `📌 Two Successive Transactions:
   Net factor = (1 ± P1/100) × (1 ± P2/100)

👉 CP = ₹1000, Profit 10% then 20%:
   SP = 1000 × 1.1 × 1.2 = 1000 × 1.32 = ₹1320
   Net Profit = 32%

👉 Profit 20%, then Loss 10%:
   Net = 1.2 × 0.9 = 1.08 → 8% net profit

📌 Formula shortcut:
   Net% = P1 + P2 + (P1×P2)/100
   (use + for profit, − for loss)

👉 20% profit, 10% loss:
   Net = 20 − 10 + (20×−10)/100 = 10 − 2 = 8% profit

🧠 MathGenZ AI Tip: Multiplier method = most reliable!`,
    },
    {
      title: "📘 Lesson 4 – Discount & Marked Price",
      body: `📌 Key Terms:
   MP (Marked Price) = Price tagged on the item
   Discount = MP − SP
   Discount % = (Discount / MP) × 100

   SP = MP × (1 − Discount%/100)

👉 MP = ₹1000, Discount = 20%:
   SP = 1000 × 0.8 = ₹800

📌 Profit with Discount:
   Shopkeeper marks 30% above CP, gives 10% discount:
   SP = CP × 1.3 × 0.9 = CP × 1.17 → Profit = 17%

📌 Two Successive Discounts d1% and d2%:
   Net discount = d1 + d2 − (d1×d2)/100

👉 10% and 20% discount:
   Net = 10 + 20 − (10×20)/100 = 30 − 2 = 28% discount

🧠 MathGenZ AI Tip: Discount is always on MP, not CP!`,
    },
    {
      title: "📘 Lesson 5 – MathGenZ Quick Tips & Shortcuts",
      body: `🧠 MathGenZ AI Quick Tips:
✅ Always write CP & SP clearly before solving
✅ Use fractions for quicker mental math
✅ Successive: multiply factors, don't add percentages!
✅ If problem has both CP unknown & SP unknown → set CP = 100 (assumed)
✅ Mark units carefully (₹, $ etc.)

📌 Profit/Loss on Multiple Items:
   Total Profit = Sum of all SPs − Sum of all CPs

📌 CP not given → assume CP = 100:
   Profit 25% → SP = 125, Loss 20% → SP = 80

📌 Common Placement Question Types:
✅ CP given + % given → find SP
✅ SP given + % given → find CP (divide!)
✅ CP & SP given → find profit/loss %
✅ Marked price + discount → find SP or CP
✅ Successive profit/loss → multiply factors

🧠 Confidence tip: Practice se CP-SP questions 10 seconds mein solve hote hain!`,
    },
  ],
  questions: [
    { q: "CP = ₹100, SP = ₹120. Profit %?", options: ["15%", "20%", "25%", "10%"], answer: 1 },
    { q: "CP = ₹500, SP = ₹600. Profit?", options: ["₹80", "₹100", "₹120", "₹150"], answer: 1 },
    { q: "CP = ₹400, SP = ₹350. Loss?", options: ["₹30", "₹40", "₹50", "₹60"], answer: 2 },
    { q: "CP = ₹800, profit 25%. Find SP.", options: ["₹900", "₹950", "₹1000", "₹1100"], answer: 2 },
    { q: "SP = ₹500, profit 20%. Find CP.", options: ["₹380", "₹400", "₹416", "₹450"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "CP = ₹800, profit 25%. SP?", options: ["₹900", "₹950", "₹1000", "₹1100"], answer: 2 },
        { q: "CP = ₹1200, loss 10%. SP?", options: ["₹1000", "₹1050", "₹1080", "₹1100"], answer: 2 },
        { q: "SP = ₹500, profit 20%. CP?", options: ["₹380", "₹400", "₹416", "₹450"], answer: 2 },
        { q: "SP = ₹450, loss 10%. CP?", options: ["₹480", "₹490", "₹500", "₹510"], answer: 2 },
        { q: "CP = ₹600, successive profits 10% & 20%. SP?", options: ["₹720", "₹750", "₹780", "₹792"], answer: 3 },
        { q: "CP = ₹1000, successive losses 10% & 20%. SP?", options: ["₹680", "₹700", "₹720", "₹750"], answer: 2 },
        { q: "Profit = ₹150, CP = ₹1200. Profit %?", options: ["10%", "12%", "12.5%", "15%"], answer: 2 },
        { q: "Loss = ₹80, CP = ₹800. Loss %?", options: ["8%", "10%", "12%", "15%"], answer: 1 },
        { q: "SP = ₹660, CP = ₹600. Profit %?", options: ["8%", "10%", "12%", "15%"], answer: 1 },
        { q: "SP = ₹450, CP = ₹500. Loss %?", options: ["8%", "10%", "12%", "15%"], answer: 1 },
        { q: "CP = ₹400, SP = ₹480. Profit?", options: ["₹60", "₹70", "₹80", "₹100"], answer: 2 },
        { q: "CP = ₹700, SP = ₹630. Loss?", options: ["₹60", "₹70", "₹80", "₹100"], answer: 1 },
        { q: "CP = ₹250, profit 12%. SP?", options: ["₹270", "₹275", "₹280", "₹290"], answer: 2 },
        { q: "CP = ₹800, loss 15%. SP?", options: ["₹640", "₹660", "₹680", "₹700"], answer: 2 },
        { q: "CP = ₹350, SP = ₹420. Profit %?", options: ["15%", "18%", "20%", "25%"], answer: 2 },
        { q: "CP = ₹500, SP = ₹425. Loss %?", options: ["10%", "12%", "15%", "18%"], answer: 2 },
        { q: "CP = ₹900, profit 20%. SP?", options: ["₹1000", "₹1050", "₹1080", "₹1100"], answer: 2 },
        { q: "CP = ₹1000, successive losses 5% & 10%. SP?", options: ["₹850", "₹855", "₹865", "₹870"], answer: 1 },
        { q: "CP = ₹450, profit 15%. SP?", options: ["₹500", "₹510", "₹517", "₹525"], answer: 2 },
        { q: "CP = ₹600, loss 25%. SP?", options: ["₹420", "₹430", "₹440", "₹450"], answer: 3 },
      ]
    },
    {
      label: "🔴 Expert Set 1 – Advanced Profit/Loss",
      difficulty: "Hard",
      questions: [
        { q: "CP = ₹1000, profit 10% then 20%. Final SP?", options: ["₹1200", "₹1280", "₹1300", "₹1320"], answer: 3 },
        { q: "CP = ₹2000, loss 10% then gain 15%. Overall?", options: ["3.5% profit", "4% profit", "3.5% loss", "5% profit"], answer: 0 },
        { q: "SP = ₹1100, profit 10%. CP?", options: ["₹950", "₹980", "₹1000", "₹1020"], answer: 2 },
        { q: "SP = ₹950, loss 5%. CP?", options: ["₹980", "₹990", "₹1000", "₹1010"], answer: 2 },
        { q: "Trader buys 5 items @ ₹200 each. Sells 3 at 20% profit, 2 at 10% loss. Net profit/loss?", options: ["₹40 profit", "₹60 profit", "₹80 profit", "₹20 loss"], answer: 0 },
        { q: "CP = ₹1000, successive profits 10% & 20%. SP?", options: ["₹1200", "₹1280", "₹1300", "₹1320"], answer: 3 },
        { q: "CP = ₹500, loss 15%. SP?", options: ["₹410", "₹415", "₹420", "₹425"], answer: 3 },
        { q: "SP = ₹660, profit 10%. CP?", options: ["₹580", "₹590", "₹600", "₹620"], answer: 2 },
        { q: "Marked price = ₹1000. Two discounts 10% & 20%. SP?", options: ["₹700", "₹710", "₹720", "₹730"], answer: 2 },
        { q: "CP = ₹750, marked 20% above, 10% discount given. Profit %?", options: ["6%", "7%", "8%", "10%"], answer: 2 },
        { q: "Successive profit 20% & 30%. Overall profit %?", options: ["50%", "54%", "56%", "60%"], answer: 2 },
        { q: "Loss 15% on first transaction, gain 20% on second. CP = ₹1000 each. Overall?", options: ["2.5% profit", "2.5% loss", "5% profit", "0%"], answer: 0 },
        { q: "CP = ₹1000, SP = ₹1200. Profit %?", options: ["15%", "20%", "25%", "30%"], answer: 1 },
        { q: "CP = ₹800, SP = ₹700. Loss %?", options: ["10%", "12.5%", "15%", "20%"], answer: 1 },
        { q: "Items bought 5 @ ₹100 each, sold 5 @ ₹120 each. Total profit?", options: ["₹80", "₹90", "₹100", "₹120"], answer: 2 },
        { q: "CP = ₹2400, sold at 15% profit then 10% loss. Net SP?", options: ["₹2340", "₹2376", "₹2380", "₹2400"], answer: 1 },
        { q: "Shopkeeper marks 40% above CP. Gives 20% discount. Profit %?", options: ["10%", "12%", "14%", "16%"], answer: 1 },
        { q: "If CP = ₹x and SP = ₹1.25x, profit %?", options: ["20%", "22%", "25%", "30%"], answer: 2 },
        { q: "Two articles CP ₹400 each. One sold at 20% profit, other 20% loss. Net?", options: ["4% loss", "4% profit", "0%", "2% loss"], answer: 0 },
        { q: "SP = ₹840, profit 20%. CP?", options: ["₹660", "₹680", "₹700", "₹720"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 2 – Elimination Round",
      difficulty: "Hard",
      questions: [
        { q: "Trader makes 20% & 30% successive profit. Overall profit %?", options: ["50%", "54%", "56%", "60%"], answer: 2 },
        { q: "Loss 15% first, gain 20% second. CP=₹1000 each. Net?", options: ["2.5% profit", "2.5% loss", "5% profit", "0%"], answer: 0 },
        { q: "CP = ₹1000, SP = ₹1200. Profit %?", options: ["15%", "20%", "25%", "30%"], answer: 1 },
        { q: "CP = ₹800, SP = ₹700. Loss %?", options: ["10%", "12.5%", "15%", "20%"], answer: 1 },
        { q: "Three items, CP ₹100 each. Sold at +10%, +20%, -15%. Net profit?", options: ["₹10", "₹12", "₹15", "₹18"], answer: 2 },
        { q: "SP = ₹1320, after 10% profit and 20% profit in succession. CP?", options: ["₹900", "₹950", "₹1000", "₹1050"], answer: 2 },
        { q: "Marked price ₹2000. Trade discount 15%, cash discount 5%. SP?", options: ["₹1600", "₹1610", "₹1625", "₹1650"], answer: 1 },
        { q: "If a man sells at ₹924 gaining 5%, what was CP?", options: ["₹840", "₹860", "₹880", "₹900"], answer: 2 },
        { q: "Sold at ₹780 losing 4%. Find CP.", options: ["₹800", "₹812", "₹820", "₹830"], answer: 1 },
        { q: "Profit % when SP = 5/4 × CP?", options: ["20%", "25%", "30%", "35%"], answer: 1 },
        { q: "Loss % when SP = 3/4 × CP?", options: ["20%", "25%", "30%", "35%"], answer: 1 },
        { q: "CP = ₹500. 10% profit on 60%, 20% loss on 40%. Net?", options: ["2%", "2% loss", "2% profit", "0%"], answer: 2 },
        { q: "Bought 100 articles @ ₹5, sold 90 @ ₹6, 10 @ ₹4. Profit/Loss?", options: ["₹30 profit", "₹40 profit", "₹50 profit", "₹60 profit"], answer: 1 },
        { q: "SP1 = ₹1000 (20% profit), SP2 = ₹800 (20% loss). Overall?", options: ["0%", "4% loss", "4% profit", "2% loss"], answer: 1 },
        { q: "A sells to B at 10% profit, B sells to C at 10% profit. C pays ₹1210. A's CP?", options: ["₹900", "₹950", "₹1000", "₹1100"], answer: 2 },
        { q: "CP = ₹600. Sold at ₹750. Profit % ?", options: ["20%", "22%", "25%", "30%"], answer: 2 },
        { q: "Two successive discounts 20% and 10%. Equivalent single discount?", options: ["28%", "29%", "30%", "32%"], answer: 0 },
        { q: "Item marked ₹800. After 25% discount SP = ? CP was ₹480. Profit %?", options: ["20%", "22%", "25%", "30%"], answer: 2 },
        { q: "Bought for ₹X. Sold at 12% profit for ₹448. Find X.", options: ["₹380", "₹390", "₹400", "₹410"], answer: 2 },
        { q: "If CP:SP = 5:6, find profit %.", options: ["15%", "18%", "20%", "25%"], answer: 2 },
      ]
    }
  ]
};

export const TSD_TOPIC = {
  name: "Time, Speed & Distance",
  lessons: ["Basic TSD Formulas", "Average Speed", "Relative Speed", "Trains & Platforms", "Boats & Streams"],
  nextTopic: { label: "Time & Work", scrollId: "topic-time-work" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – Basic TSD Formulas",
      body: `Calm mind rakho — distance aur speed khud set ho jaayenge. 🧘

🔹 The Three Core Formulas:
   Speed    = Distance / Time
   Time     = Distance / Speed
   Distance = Speed × Time

📌 Unit Conversions (Must Know!):
   km/h → m/s : multiply by 5/18
   m/s → km/h : multiply by 18/5

👉 Example: 72 km/h = 72 × (5/18) = 20 m/s
👉 Example: 25 m/s = 25 × (18/5) = 90 km/h

🧠 MathGenZ AI Tip: Unit conversion galat hone se pura answer wrong hota hai — always check!`,
    },
    {
      title: "📘 Lesson 2 – Average Speed",
      body: `📌 Case 1: Equal TIME intervals:
   Average Speed = (S1 + S2 + ... ) / n

📌 Case 2: Equal DISTANCE intervals (Most Placement Questions!):
   Average Speed = 2 × S1 × S2 / (S1 + S2)

👉 Example: 60 km/h and 40 km/h for equal distances:
   Avg Speed = (2 × 60 × 40) / (60 + 40) = 4800/100 = 48 km/h

📌 Three equal distances: S1, S2, S3
   Avg = 3×S1×S2×S3 / (S1×S2 + S2×S3 + S1×S3)

⚠️ Common Mistake: Never just average the speeds for equal distance!

🧠 MathGenZ AI Tip: Harmonic mean for equal distance, arithmetic mean for equal time.`,
    },
    {
      title: "📘 Lesson 3 – Relative Speed",
      body: `📌 Two Objects Moving:

   Same Direction: Relative Speed = |S1 − S2|
   Opposite Direction: Relative Speed = S1 + S2

📌 Time to Meet / Cross:
   Time = (Sum of lengths) / Relative Speed

👉 Two trains 200m and 150m, opposite directions, speeds 60 & 90 km/h:
   Relative Speed = 60+90 = 150 km/h = 150×(5/18) = 41.67 m/s
   Total length = 350m
   Time = 350 / 41.67 ≈ 8.4 sec

📌 Shortcut for Train crossing a MAN (stationary):
   Time = Train Length / Train Speed

📌 Train crossing a PLATFORM:
   Time = (Train + Platform length) / Train Speed

🧠 MathGenZ AI Tip: Train problems mein always convert km/h to m/s!`,
    },
    {
      title: "📘 Lesson 4 – Trains & Platforms",
      body: `📌 Train crosses a stationary object:
   Distance = Length of train (+ length of object if it has size)

   Train crosses a pole: Distance = Length of train
   Train crosses a platform: Distance = Length of train + Length of platform
   Train crosses another train (same dir): Distance = Sum of lengths, Relative speed = |S1−S2|
   Train crosses another train (opp dir): Distance = Sum of lengths, Relative speed = S1+S2

👉 A 200m train at 72 km/h crosses a 100m platform:
   Speed = 72 × 5/18 = 20 m/s
   Distance = 200+100 = 300m
   Time = 300/20 = 15 seconds

📌 Find train speed: Speed = (L_train + L_platform) / Time

🧠 MathGenZ AI Tip: Always draw the scenario — it prevents confusion!`,
    },
    {
      title: "📘 Lesson 5 – Boats & Streams",
      body: `📌 Key Terms:
   u = Speed of boat in still water
   v = Speed of stream / current

   Downstream speed (with current) = u + v
   Upstream speed (against current) = u − v

📌 Finding u and v:
   u = (Downstream + Upstream) / 2
   v = (Downstream − Upstream) / 2

👉 Downstream = 14 km/h, Upstream = 10 km/h:
   Boat speed = (14+10)/2 = 12 km/h
   Stream speed = (14−10)/2 = 2 km/h

📌 Time for a trip:
   Time = Distance / Speed
   Downstream: T = D / (u+v)
   Upstream:   T = D / (u−v)

🧠 MathGenZ AI Tip: MathGenZ Quick Trick — average of downstream & upstream = boat speed!`,
    },
  ],
  questions: [
    { q: "A car travels 60 km in 2 hours. Speed?", options: ["25 km/h", "30 km/h", "35 km/h", "40 km/h"], answer: 1 },
    { q: "Speed = 72 km/h in m/s?", options: ["18 m/s", "20 m/s", "25 m/s", "30 m/s"], answer: 1 },
    { q: "Train 200m + platform 100m. Speed = 20 m/s. Time to cross?", options: ["12s", "15s", "18s", "20s"], answer: 1 },
    { q: "Boat: still water = 12 km/h, stream = 3 km/h. Upstream speed?", options: ["7", "8", "9", "10"], answer: 2 },
    { q: "Two trains 120 km apart, towards each other at 40 & 60 km/h. Time to meet?", options: ["1h", "1.2h", "1.5h", "2h"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "Two trains 120km apart, towards each other at 40 & 60 km/h. Time to meet?", options: ["1h", "1.2h", "1.5h", "2h"], answer: 1 },
        { q: "Train 200m, man walking at 5 km/h, crosses in 20 sec. Train speed?", options: ["36 km/h", "41 km/h", "40.4 km/h", "45 km/h"], answer: 1 },
        { q: "Car: first half at 40 km/h, second half at 60 km/h. Average speed?", options: ["46 km/h", "48 km/h", "50 km/h", "52 km/h"], answer: 1 },
        { q: "Boat: 30 km downstream in 2h, returns upstream in 3h. Stream speed?", options: ["2 km/h", "2.5 km/h", "3 km/h", "4 km/h"], answer: 1 },
        { q: "Man walks 5km north, 12km east. Distance from start?", options: ["11 km", "12 km", "13 km", "14 km"], answer: 2 },
        { q: "Two cars, opp directions, 30 & 40 km/h. Distance after 2 hours?", options: ["120 km", "140 km", "160 km", "180 km"], answer: 1 },
        { q: "Train 100m + platform 120m in 24 sec. Speed?", options: ["8 m/s", "9 m/s", "10 m/s", "12 m/s"], answer: 2 },
        { q: "Man: 100m in 20 sec. Speed in m/s?", options: ["4 m/s", "5 m/s", "6 m/s", "8 m/s"], answer: 1 },
        { q: "Train 200m + train 150m, opposite, cross in 20 sec. Sum of speeds (m/s)?", options: ["14.5 m/s", "17.5 m/s", "20 m/s", "22.5 m/s"], answer: 1 },
        { q: "Man: 3 km in 30 min, then 5 km in 1h. Average speed?", options: ["4 km/h", "4.5 km/h", "5 km/h", "5.3 km/h"], answer: 3 },
        { q: "Car: 60 km at 60 km/h, then 90 km/h. Total 150 km. Average speed?", options: ["70 km/h", "72 km/h", "75 km/h", "80 km/h"], answer: 1 },
        { q: "Relative speed = 20 km/h, distance = 100 km. Time to meet?", options: ["4h", "5h", "6h", "8h"], answer: 1 },
        { q: "Train 120m crosses man in 6 sec. Speed?", options: ["18 km/h", "20 m/s", "72 km/h", "60 km/h"], answer: 2 },
        { q: "Car: 60 km at 30 km/h, then 60 km at 60 km/h. Average speed?", options: ["40 km/h", "42 km/h", "44 km/h", "45 km/h"], answer: 0 },
        { q: "Runner: 400m in 50 sec. Speed?", options: ["6 m/s", "7 m/s", "8 m/s", "10 m/s"], answer: 2 },
        { q: "Train + 300m bridge in 30 sec. Train length = 200m. Speed?", options: ["15 m/s", "16.67 m/s", "18 m/s", "20 m/s"], answer: 1 },
        { q: "Boat: still water 12 km/h, stream 3 km/h. Downstream 15 km. Time?", options: ["1h", "1.5h", "2h", "2.5h"], answer: 0 },
        { q: "Train + 500m bridge in 25 sec. Speed?", options: ["18 km/h", "20 m/s", "72 km/h", "36 km/h"], answer: 1 },
        { q: "Distance = 120 km. 40 km/h first 60 km, 60 km/h next 60 km. Average speed?", options: ["46 km/h", "48 km/h", "50 km/h", "52 km/h"], answer: 1 },
        { q: "Two people: 6 km/h and 4 km/h, same direction. 10 km apart. Time to meet?", options: ["3h", "4h", "5h", "6h"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 1 – Advanced TSD",
      difficulty: "Hard",
      questions: [
        { q: "Two trains 180 km apart, 50 & 70 km/h towards each other. Time to meet?", options: ["1.5h", "1.8h", "2h", "2.5h"], answer: 0 },
        { q: "200m + 100m trains, opposite, cross in 20 sec. Sum of speeds (m/s)?", options: ["13", "14", "15", "16"], answer: 2 },
        { q: "Car: 60 km at 40 km/h, 90 km at 60 km/h. Average speed?", options: ["48 km/h", "50 km/h", "51.43 km/h", "54 km/h"], answer: 2 },
        { q: "Boat: 30 km downstream in 2h, upstream in 3h. Stream speed?", options: ["2 km/h", "2.5 km/h", "3 km/h", "4 km/h"], answer: 1 },
        { q: "Man runs around circle radius 7 km at 5 km/h. Time for one round?", options: ["8.4h", "8.6h", "8.8h", "9h"], answer: 2 },
        { q: "Two cars same point, same dir, 20 km apart, 50 & 70 km/h. Time to meet?", options: ["45 min", "50 min", "55 min", "60 min"], answer: 3 },
        { q: "Train 120m + bridge 180m in 36 sec. Speed (m/s)?", options: ["7.5 m/s", "8 m/s", "8.33 m/s", "9 m/s"], answer: 2 },
        { q: "Equal distance: 60 & 80 km/h. Average speed?", options: ["68.57 km/h", "70 km/h", "71 km/h", "72 km/h"], answer: 0 },
        { q: "Boat: 60 km downstream 3h, upstream 4h. Speed of stream?", options: ["2 km/h", "2.5 km/h", "3 km/h", "4 km/h"], answer: 1 },
        { q: "Train 100m crosses man walking at 5 km/h (same dir) in 10 sec. Train speed?", options: ["36 km/h", "41 km/h", "40.4 km/h", "45 km/h"], answer: 1 },
        { q: "Two trains 300m & 200m cross each other in 25 sec opp direction. Sum of speeds?", options: ["18 m/s", "20 m/s", "22 m/s", "24 m/s"], answer: 1 },
        { q: "3 trips over same dist: 60, 70, 80 km/h. Average speed?", options: ["68.57 km/h", "69.9 km/h", "70 km/h", "71 km/h"], answer: 1 },
        { q: "Man: 5 km at 4 km/h, 3 km at 6 km/h. Average speed?", options: ["4.5 km/h", "4.8 km/h", "5 km/h", "5.2 km/h"], answer: 1 },
        { q: "Train A: 80 km/h, Train B: 100 km/h. A starts 1h earlier. B catches A at what distance?", options: ["380 km", "400 km", "420 km", "440 km"], answer: 1 },
        { q: "Boat upstream 24 km in 6h, downstream same 24 km in 4h. Still water speed?", options: ["4 km/h", "5 km/h", "6 km/h", "7 km/h"], answer: 1 },
        { q: "A walks 4 km/h for 2h, then 6 km/h for 1h. Total distance?", options: ["12 km", "13 km", "14 km", "16 km"], answer: 2 },
        { q: "Car covers 200 km. First 100 km at 50 km/h, next at 100 km/h. Average speed?", options: ["60 km/h", "63 km/h", "66.67 km/h", "70 km/h"], answer: 2 },
        { q: "Two cyclists start same point, opp dirs, 12 & 18 km/h. Distance in 2.5h?", options: ["60 km", "65 km", "70 km", "75 km"], answer: 3 },
        { q: "Train crosses 200m platform in 30 sec. Train length = 100m. Speed?", options: ["8 m/s", "9 m/s", "10 m/s", "12 m/s"], answer: 2 },
        { q: "Jogger: 200m in 40 sec. Speed in km/h?", options: ["15 km/h", "17 km/h", "18 km/h", "20 km/h"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 2 – Placement Elimination",
      difficulty: "Hard",
      questions: [
        { q: "Train 100m, crosses man at 5 km/h in 10 sec. Train speed (km/h)?", options: ["36 km/h", "40.4 km/h", "41 km/h", "45 km/h"], answer: 1 },
        { q: "Trains 300m & 200m cross in 25 sec opp dir. Sum of speeds (m/s)?", options: ["18", "20", "22", "24"], answer: 1 },
        { q: "3 trips same dist: 60, 70, 80 km/h. Average speed?", options: ["68.57", "69.9", "70", "71"], answer: 1 },
        { q: "Man: 5 km at 4 km/h, 3 km at 6 km/h. Average speed?", options: ["4.5", "4.8", "5.0", "5.2"], answer: 1 },
        { q: "Two trains start opp ends, 300 km apart, 60 & 90 km/h. Time to meet?", options: ["1h", "2h", "2.5h", "3h"], answer: 1 },
        { q: "Speed 90 km/h → m/s?", options: ["20 m/s", "25 m/s", "28 m/s", "30 m/s"], answer: 1 },
        { q: "Distance 500 km. Speed 100 km/h. Time?", options: ["4h", "4.5h", "5h", "6h"], answer: 2 },
        { q: "Train passes 400m bridge in 40 sec. Train = 200m. Speed (m/s)?", options: ["12", "15", "16", "18"], answer: 1 },
        { q: "Boat: downstream 20 km/h, upstream 14 km/h. Still water speed?", options: ["15 km/h", "16 km/h", "17 km/h", "18 km/h"], answer: 2 },
        { q: "A man takes 2h to reach B from A at 30 km/h. Distance A to B?", options: ["50 km", "55 km", "60 km", "65 km"], answer: 2 },
        { q: "Car A: 40 km/h, B: 60 km/h, same dir, 40 km gap. Time for B to catch A?", options: ["1h", "1.5h", "2h", "2.5h"], answer: 2 },
        { q: "Cyclist: 10 km in 30 min. Speed in km/h?", options: ["15", "18", "20", "25"], answer: 2 },
        { q: "Train: 72 km/h. Crosses 250m bridge. Train = 50m. Time?", options: ["12 sec", "15 sec", "18 sec", "20 sec"], answer: 1 },
        { q: "Two walkers, 6 km/h and 4 km/h, opp dir, start same pt. Distance in 3h?", options: ["28 km", "30 km", "32 km", "36 km"], answer: 1 },
        { q: "Boat: still 10 km/h, stream 2 km/h. 36 km upstream. Time?", options: ["4.5h", "5h", "5.5h", "6h"], answer: 0 },
        { q: "Average speed: 40 km/h for 2h, 60 km/h for 3h. Overall?", options: ["50 km/h", "52 km/h", "53 km/h", "56 km/h"], answer: 1 },
        { q: "Distance 240 km. 60 km/h for first 120 km, 80 km/h rest. Avg speed?", options: ["66.67 km/h", "68.57 km/h", "70 km/h", "72 km/h"], answer: 1 },
        { q: "Train crosses pole in 10 sec at 36 km/h. Train length?", options: ["80m", "90m", "100m", "120m"], answer: 2 },
        { q: "Two bikes: 50 & 70 km/h, same dir, 100 km gap. When does faster catch slower?", options: ["4h", "5h", "6h", "7h"], answer: 1 },
        { q: "Man rows 9 km upstream in 3h, 9 km downstream in 1.5h. Stream speed?", options: ["1 km/h", "1.5 km/h", "2 km/h", "2.5 km/h"], answer: 1 },
      ]
    }
  ]
};

export const TIME_WORK_TOPIC = {
  name: "Time & Work",
  lessons: ["Work Basics & Rate", "Multiple People Working", "Efficiency Concept", "Work + Undo Combo", "Alternating Workers"],
  nextTopic: { label: "Pipes & Cisterns", scrollId: "topic-pipes-cisterns" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – Basics of Time & Work",
      body: `Calm mind rakho — kaam khud calculate ho jaayega. 🧘

🔹 Core Concept:
   Work = Rate × Time
   If A completes work in x hours → Rate = 1/x per hour

📌 Key Formulas:
   Work done = Efficiency × Time
   Time = Work ÷ Efficiency
   Efficiency = Work ÷ Time

👉 A completes in 5 hrs → does 1/5 work per hour
👉 B completes in 10 hrs → does 1/10 work per hour

📌 Together (A + B):
   Work/hour = 1/5 + 1/10 = 2/10 + 1/10 = 3/10
   Time = 1 ÷ (3/10) = 10/3 = 3.33 hours

🧠 MathGenZ AI Tip: Always take total work = 1 unit!`,
    },
    {
      title: "📘 Lesson 2 – Two/Three People Working Together",
      body: `📌 Two People (A and B):
   Time together = (x × y) / (x + y)

👉 A = 6 hrs, B = 8 hrs:
   Together = (6×8)/(6+8) = 48/14 = 24/7 ≈ 3.43 hrs

📌 Three People (A, B, C):
   Rate = 1/a + 1/b + 1/c
   Time = 1 / (1/a + 1/b + 1/c)

👉 A=4h, B=6h, C=12h together:
   Rate = 1/4 + 1/6 + 1/12 = 3/12 + 2/12 + 1/12 = 6/12 = 1/2
   Time = 2 hours

📌 Partial Work:
   A works for 2h alone then B joins for remaining:
   Work done by A in 2h = 2 × (1/a)
   Remaining = 1 − (2/a), done by A+B together

🧠 MathGenZ AI Tip: LCM method — assume total work = LCM of days for easy calculation!`,
    },
    {
      title: "📘 Lesson 3 – LCM Method (Fastest Technique!)",
      body: `📌 LCM Method — Most efficient for placement exams!

Step 1: Find LCM of all given times
Step 2: LCM = total work units
Step 3: Each person's work per day = LCM / their days
Step 4: Add efficiencies, divide total work

👉 A = 6 days, B = 8 days, C = 12 days:
   LCM = 24 (total work)
   A does 4 units/day, B does 3/day, C does 2/day
   Together: 4+3+2 = 9 units/day
   Time = 24/9 = 8/3 = 2.67 days

👉 A = 5 days, B = 10 days:
   LCM = 10, A=2/day, B=1/day
   Together: 3/day, Time = 10/3 days

🧠 MathGenZ AI Tip: LCM method is 3× faster than fraction method for exams!`,
    },
    {
      title: "📘 Lesson 4 – Work + Undo (Cistern Style)",
      body: `📌 When one person works and another undoes:
   Net rate = Rate of worker − Rate of undoer

👉 A fills in 9h, B empties in 12h (both open):
   Net rate = 1/9 − 1/12 = 4/36 − 3/36 = 1/36
   Time to fill = 36 hours

📌 Work done after t hours:
   Work = (Rate_worker − Rate_undoer) × t

👉 A builds wall in 6h, B breaks at 1/9 per hour:
   Net = 1/6 − 1/9 = 3/18 − 2/18 = 1/18
   Full wall = 18 hours

🧠 MathGenZ AI Tip: "Undo" type = subtract efficiencies. Yahi pipes & cisterns mein bhi lagta hai!`,
    },
    {
      title: "📘 Lesson 5 – Alternating Workers & Quick Tips",
      body: `📌 Alternating Work:
   A and B work alternately, starting with A:
   Work in 2 days = (1/a + 1/b)
   Full rounds = 1 ÷ (1/a + 1/b)
   Check remaining after full rounds

👉 A = 4 days, B = 6 days, A starts:
   Per 2-day cycle = 1/4 + 1/6 = 5/12
   In 4 days: 10/12 = 5/6 done
   Remaining = 1/6, now A's turn: 1/6 ÷ (1/4) = 2/3 days
   Total = 4 + 2/3 = 4.67 days

🧠 MathGenZ AI Quick Tips:
✅ Total work = 1 unit always
✅ Use LCM method for speed
✅ Alternating → calculate 2-day cycle first
✅ Partial work → subtract what's done
✅ Verify: sum of all work done = 1`,
    },
  ],
  questions: [
    { q: "A can do work in 5 hrs. Work done in 1 hr?", options: ["1/4", "1/5", "1/6", "1/8"], answer: 1 },
    { q: "A=6hr, B=8hr. Time together?", options: ["3 hr", "24/7 hr", "3.5 hr", "4 hr"], answer: 1 },
    { q: "A=10hr, B=15hr. Together time?", options: ["5hr", "6hr", "7hr", "8hr"], answer: 1 },
    { q: "A=4hr, B=6hr, C=12hr. Together?", options: ["1.5hr", "2hr", "2.5hr", "3hr"], answer: 1 },
    { q: "A completes 1/3 work in 2 hrs. Total time?", options: ["4hr", "5hr", "6hr", "8hr"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "A=6h, B=8h. Together?", options: ["3h", "24/7h", "3.5h", "4h"], answer: 1 },
        { q: "A=10h, B=15h. Together?", options: ["5h", "6h", "7h", "8h"], answer: 1 },
        { q: "A=12h, B=8h. Together?", options: ["4h", "4.8h", "5h", "6h"], answer: 1 },
        { q: "A=5h. Half work time?", options: ["1.5h", "2h", "2.5h", "3h"], answer: 2 },
        { q: "A completes 1/4 work in 2h. Total?", options: ["6h", "7h", "8h", "10h"], answer: 2 },
        { q: "A=6h, B=8h. A works 2h, B works 3h. Fraction completed?", options: ["11/24", "12/24", "13/24", "15/24"], answer: 0 },
        { q: "A=7h. Fraction done in 5h?", options: ["5/7", "6/7", "4/7", "3/7"], answer: 0 },
        { q: "A=9h, B undoes at 1/12/h. Net time to complete?", options: ["36h", "30h", "28h", "24h"], answer: 0 },
        { q: "Work rates 1/3 & 1/4 per hour. Together?", options: ["12/7h", "1.5h", "2h", "7/12h"], answer: 0 },
        { q: "Work 10h. Fraction after 4h?", options: ["3/10", "2/5", "1/2", "3/5"], answer: 1 },
        { q: "A=6h fills, B=9h empties. Net work/hour?", options: ["1/18", "1/9", "1/6", "2/9"], answer: 0 },
        { q: "Tank 3/5 done in 4h. Total time?", options: ["6h", "6.5h", "6.67h", "7h"], answer: 2 },
        { q: "A=8h, B=12h, C=24h (removes). Time?", options: ["6h", "7h", "8h", "9h"], answer: 2 },
        { q: "A fills 10h, B removes 15h. Fraction after 2h?", options: ["1/15", "1/12", "1/9", "2/15"], answer: 0 },
        { q: "A=5h, another undoes 2h net. Net fraction?", options: ["3/10", "1/2", "7/10", "1/5"], answer: 2 },
        { q: "A=6h, B=3h. Together?", options: ["1h", "1.5h", "2h", "2.5h"], answer: 2 },
        { q: "A=12h. Fraction in 7h?", options: ["5/12", "7/12", "1/2", "2/3"], answer: 1 },
        { q: "A=8h, B=10h (undoes). Net per hour?", options: ["1/40", "3/40", "1/8", "1/20"], answer: 0 },
        { q: "Half work done. A completes in 4h. Time to finish remaining?", options: ["1h", "1.5h", "2h", "2.5h"], answer: 2 },
        { q: "A=6h, B=8h. Fraction in 1h?", options: ["7/24", "5/24", "1/4", "1/3"], answer: 0 },
      ]
    },
    {
      label: "🔴 Expert Set 1 – Advanced Multiple People",
      difficulty: "Hard",
      questions: [
        { q: "A=6h, B=8h, C removes=12h. Net time?", options: ["8h", "9.6h", "10h", "12h"], answer: 1 },
        { q: "A=1/3/h, B=1/4/h. Time to complete?", options: ["12/7h", "7/12h", "2h", "3h"], answer: 0 },
        { q: "A=4h, B=6h. Alternate 1h each, A starts. Total time?", options: ["4.5h", "4.67h", "5h", "5.33h"], answer: 1 },
        { q: "A=8h, B=12h. Alternate 1h each. Total time?", options: ["9h", "9.6h", "10h", "11h"], answer: 1 },
        { q: "A=5h, B=10h. A works 2h, B joins. Time for rest?", options: ["8/3h", "3h", "10/3h", "4h"], answer: 0 },
        { q: "A=1/3 in 2h, B undoes 1/6/h. Net fraction in 3h?", options: ["0", "1/6", "1/4", "1/3"], answer: 0 },
        { q: "A+B complete 3/4 work in 2h. Full work?", options: ["2.5h", "2.67h", "3h", "3.5h"], answer: 1 },
        { q: "A=6h, B=8h, C=12h (removes). Time?", options: ["8h", "9h", "10h", "12h"], answer: 2 },
        { q: "A=1/5/h, B=1/6/h, C removes=1/12/h. Time?", options: ["60/17h", "4h", "5h", "6h"], answer: 0 },
        { q: "A=4h, B=6h. Alternate 1h. Total?", options: ["4.5h", "4.67h", "5h", "5.33h"], answer: 1 },
        { q: "A=5h, B removes 1/10/h. Net in 3h?", options: ["3/10", "1/3", "2/5", "1/2"], answer: 0 },
        { q: "A+B = 1/2 work in 1h. Full work?", options: ["1.5h", "2h", "2.5h", "3h"], answer: 1 },
        { q: "A=10h, B=12h, C=15h. Together?", options: ["3.33h", "4h", "4.44h", "5h"], answer: 1 },
        { q: "A does 40% in 4h. Total time?", options: ["8h", "9h", "10h", "12h"], answer: 2 },
        { q: "A=8h, B=12h. A works alone 2h then B joins. Total?", options: ["4h", "4.5h", "5h", "5.5h"], answer: 2 },
        { q: "A=6h, B=9h, C=18h. All together?", options: ["2.5h", "3h", "3.5h", "4h"], answer: 1 },
        { q: "A works 3h (rate 1/6). B undoes 1h (rate 1/12). Net after 4h?", options: ["1/4", "1/3", "5/12", "1/2"], answer: 2 },
        { q: "Pipe fills in 6h, empties in 9h, both open. Time to fill?", options: ["16h", "17h", "18h", "19h"], answer: 2 },
        { q: "A=1/4 work in 2h, B=1/3 work in 2h. Together finish in?", options: ["2h", "2.4h", "3h", "3.6h"], answer: 1 },
        { q: "A & B alternate. A=5h alone, B=8h alone. A starts. Total?", options: ["5.8h", "6h", "6.15h", "6.5h"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 2 – Elimination Round",
      difficulty: "Hard",
      questions: [
        { q: "A=1/5/h, B=1/6/h, C=1/12/h (removes). Time to complete?", options: ["3h", "4h", "5h", "6h"], answer: 1 },
        { q: "A=4h, B=6h. Alternate 1h each. Total time?", options: ["4.5h", "4.67h", "5h", "5.33h"], answer: 1 },
        { q: "A=5h, B removes 1/10/h. Net work in 3h?", options: ["3/10", "1/3", "2/5", "1/2"], answer: 0 },
        { q: "A+B=1/2 work in 1h. Full work time?", options: ["1.5h", "2h", "2.5h", "3h"], answer: 1 },
        { q: "A=3h, B=4h, C=12h (undoes). Together?", options: ["4h", "5h", "6h", "8h"], answer: 0 },
        { q: "A=8h, B=12h, C=24h. All together?", options: ["4h", "4.5h", "5h", "6h"], answer: 0 },
        { q: "A=6h alone, B=4h alone. A works 1h, then B joins. Total?", options: ["2.5h", "2.67h", "3h", "3.5h"], answer: 1 },
        { q: "A=10h, B=15h, C undoes=30h. Net time?", options: ["6h", "7h", "8h", "9h"], answer: 0 },
        { q: "Work = 120 units. A=10/day, B=15/day. Together days?", options: ["4.8", "5", "5.5", "6"], answer: 0 },
        { q: "A=5h, B=8h. A works 2h alone, B joins. Time left?", options: ["2.5h", "2.67h", "3h", "3.2h"], answer: 1 },
        { q: "Tank: A fills 1/3 in 2h, B fills 1/4 in 3h. Both open. Net rate?", options: ["1/6 + 1/12", "1/6 - 1/12", "7/24", "5/12 per hour"], answer: 2 },
        { q: "3 workers, A=6, B=9, C=12 (removes). Net time?", options: ["36h", "18h", "12h", "9h"], answer: 0 },
        { q: "A completes 2/5 work in 4h. Total?", options: ["8h", "9h", "10h", "12h"], answer: 2 },
        { q: "A & B together: 10h. A alone: 15h. B alone?", options: ["25h", "28h", "30h", "35h"], answer: 2 },
        { q: "A=8h, B=6h, C=12h. A & B work 2h, then C joins. Remaining time?", options: ["1h", "1.5h", "2h", "2.5h"], answer: 0 },
        { q: "Alternate: A=1/5/day, B=1/7/day, A starts. Work in 4 days?", options: ["12/35", "24/35", "6/7", "5/7"], answer: 1 },
        { q: "A=6h, but takes 2 breaks of 30min each. Total actual time?", options: ["7h", "7.5h", "8h", "8.5h"], answer: 0 },
        { q: "Efficiency A:B = 3:2. Together = 5h. A alone?", options: ["7h", "7.5h", "8h", "8.33h"], answer: 3 },
        { q: "A alone 20h, B alone 12h, both together 3h then B leaves. Total time?", options: ["8.75h", "9h", "9.5h", "10h"], answer: 0 },
        { q: "A=4h, B=6h. Alternate 1h (A starts). When is 7/8 work done?", options: ["4h 20min", "4h 30min", "5h", "5h 20min"], answer: 1 },
      ]
    }
  ]
};

export const PIPES_CISTERNS_TOPIC = {
  name: "Pipes & Cisterns",
  lessons: ["Pipe Basics & Rates", "Filling + Emptying Together", "Multiple Pipes", "Alternating Pipes", "Complex Scenarios"],
  nextTopic: { label: "Data Interpretation", scrollId: "topic-di" },
  lessonContent: [
    {
      title: "📘 Lesson 1 – Pipe Basics",
      body: `Calm mind rakho — water problems khud solve ho jaayenge. 🧘

🔹 Core Concepts:
   Pipe fills → positive rate
   Pipe empties → negative rate
   Tank capacity = 1 unit

   Rate of Pipe A (fills in x hrs) = 1/x per hour
   Rate of Pipe B (empties in y hrs) = 1/y per hour (negative)

📌 Fraction filled by pipe A in 1 hr = 1/x

👉 Pipe fills in 5h → 1/5 tank per hour
👉 Pipe fills in 8h → 1/8 per hour → in 2h fills 2/8 = 1/4

🧠 MathGenZ AI Tip: Always convert all times to same unit (hours or minutes)!`,
    },
    {
      title: "📘 Lesson 2 – Filling + Emptying Together",
      body: `📌 Net Rate:
   Net rate = (Sum of filling rates) − (Sum of emptying rates)

   Time to fill = 1 / Net rate

👉 Pipe A fills in 10h, Pipe B empties in 15h. Both open:
   Net = 1/10 − 1/15 = 3/30 − 2/30 = 1/30
   Time = 30 hours

👉 Two fill pipes: 12h and 8h, one empty pipe: 24h:
   Net = 1/12 + 1/8 − 1/24
       = 2/24 + 3/24 − 1/24 = 4/24 = 1/6
   Time = 6 hours

📌 If tank is partially full:
   Time to fill remaining = (Remaining fraction) / Net rate

🧠 MathGenZ AI Tip: LCM method same as Time & Work — use it!`,
    },
    {
      title: "📘 Lesson 3 – LCM Method for Pipes",
      body: `📌 Same as Time & Work — LCM gives total units!

Step 1: Find LCM of all pipe times
Step 2: LCM = total tank capacity
Step 3: Each pipe's rate per hour = LCM / pipe time
Step 4: Net rate = sum of fill rates − empty rates
Step 5: Time = Total units / Net rate

👉 A=6h, B=8h, C empties=12h:
   LCM = 24 units
   A = 4/h, B = 3/h, C = −2/h
   Net = 4+3−2 = 5/h
   Time = 24/5 = 4.8 hours

👉 A=5h, B=10h:
   LCM = 10, A=2/h, B=1/h, Net=3/h
   Time = 10/3 = 3.33h

🧠 MathGenZ AI Tip: LCM se karo — fractions se nahi! Fast aur accurate.`,
    },
    {
      title: "📘 Lesson 4 – Alternate & Sequential Pipe Operations",
      body: `📌 Scenario: Pipe A opens first for t1 hours, then Pipe B opens together.

Step 1: Calculate work done by A alone in t1 hours
Step 2: Remaining = 1 − (t1 × rate_A)
Step 3: Remaining done by A+B at combined rate

👉 A fills in 5h, opened alone 2h, then B (fills in 10h) joins:
   Work in 2h = 2/5
   Remaining = 3/5
   A+B rate = 1/5+1/10 = 3/10
   Time = (3/5) / (3/10) = 2 hours
   Total = 2 + 2 = 4 hours

📌 Alternate opening (A open 1h, then B open 1h, repeat):
   Per 2h cycle = 1 × rate_A + 1 × rate_B
   Find how many cycles to fill, then check remainder

🧠 MathGenZ AI Tip: Break into phases. Don't try to solve everything in one equation!`,
    },
    {
      title: "📘 Lesson 5 – Complex Problems & Quick Tips",
      body: `📌 Tank partially filled scenario:
   If tank is already x fraction full:
   Remaining = (1-x)
   Time = (1-x) / Net rate

📌 Leak problem:
   Pipe fills in A hours, but due to leak fills in B hours (B > A):
   Leak rate = 1/A − 1/B
   Time to empty full tank through leak = 1/(1/A − 1/B)

👉 Pipe fills in 4h, with leak fills in 5h:
   Leak rate = 1/4 − 1/5 = 1/20
   Leak empties in 20 hours

🧠 MathGenZ AI Quick Tips:
✅ Always convert times to same unit
✅ Take tank = 1 unit
✅ Use LCM for multiple pipes
✅ Fraction errors are most common — double check
✅ Net rate = add fills, subtract empties`,
    },
  ],
  questions: [
    { q: "Pipe fills tank in 5h. Fraction in 1h?", options: ["1/4", "1/5", "1/6", "1/8"], answer: 1 },
    { q: "A fills in 6h, B fills in 3h. Both open. Time?", options: ["1h", "1.5h", "2h", "2.5h"], answer: 2 },
    { q: "A fills in 10h, B empties in 15h. Net time?", options: ["25h", "28h", "30h", "35h"], answer: 2 },
    { q: "A=6h, B=8h, C empties=12h. Time to fill?", options: ["4h", "4.4h", "4.8h", "5h"], answer: 2 },
    { q: "Pipe fills in 4h. Leak empties in 20h. Net time to fill?", options: ["4h", "4.5h", "5h", "6h"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "A=6h, B=8h. Both open. Time?", options: ["3h", "24/7h", "3.5h", "4h"], answer: 1 },
        { q: "A fills=10h, B empties=15h. Net time?", options: ["25h", "28h", "30h", "35h"], answer: 2 },
        { q: "A=12h, B=8h. Together?", options: ["4h", "4.8h", "5h", "6h"], answer: 1 },
        { q: "Pipe fills in 5h. Half filled in?", options: ["1.5h", "2h", "2.5h", "3h"], answer: 2 },
        { q: "A fills 1/4 in 2h. Total time?", options: ["6h", "7h", "8h", "10h"], answer: 2 },
        { q: "A=6h, B=8h. A open 2h, B 3h. Fraction?", options: ["11/24", "12/24", "13/24", "14/24"], answer: 0 },
        { q: "Pipe fills in 7h. Fraction in 5h?", options: ["5/7", "6/7", "4/7", "3/7"], answer: 0 },
        { q: "A=9h, B empties=12h. Both open. Time to fill?", options: ["36h", "30h", "28h", "24h"], answer: 0 },
        { q: "A=1/3/h, B=1/4/h. Fraction in 1h?", options: ["7/12", "5/12", "1/2", "2/3"], answer: 0 },
        { q: "Full in 10h. Fraction after 4h?", options: ["3/10", "2/5", "1/2", "3/5"], answer: 1 },
        { q: "A fills=6h, B empties=9h. Net per hour?", options: ["1/18", "1/9", "1/6", "2/9"], answer: 0 },
        { q: "3/5 full after 4h. Total time?", options: ["6h", "6.5h", "6.67h", "7h"], answer: 2 },
        { q: "A=8h, B=12h, C=24h (removes). Time?", options: ["6h", "7h", "8h", "9h"], answer: 2 },
        { q: "A fills=10h, B empties=15h. Fraction after 2h?", options: ["1/15", "1/12", "1/9", "2/15"], answer: 0 },
        { q: "A=5h, B empties=2h. Net fraction?", options: ["3/10", "1/2", "7/10", "1/5"], answer: 2 },
        { q: "A=6h, B=3h. Together?", options: ["1h", "1.5h", "2h", "2.5h"], answer: 2 },
        { q: "Pipe fills in 12h. Fraction in 7h?", options: ["5/12", "7/12", "1/2", "2/3"], answer: 1 },
        { q: "A fills=8h, B empties=10h. Net in 1h?", options: ["1/40", "3/40", "1/8", "1/20"], answer: 0 },
        { q: "Tank 1/2 full. Pipe fills in 4h. Time to fill rest?", options: ["1h", "1.5h", "2h", "2.5h"], answer: 2 },
        { q: "A=6h, B=8h. Fraction in 1h?", options: ["7/24", "5/24", "1/4", "1/3"], answer: 0 },
      ]
    },
    {
      label: "🔴 Expert Set 1 – Advanced Pipes",
      difficulty: "Hard",
      questions: [
        { q: "A=6h, B=8h, C removes=12h. Time?", options: ["8h", "9.6h", "10h", "12h"], answer: 1 },
        { q: "A fills in 7h. After 3h, B empties for 2h. Then A alone. Total time to fill?", options: ["9h", "10h", "11h", "12h"], answer: 2 },
        { q: "A=5h, B=6h. A open 2h, B open 3h. Remaining fraction?", options: ["1/6", "1/5", "1/4", "1/3"], answer: 0 },
        { q: "A=8h, B=12h. Alternate 1h each. Total?", options: ["9h", "9.6h", "10h", "11h"], answer: 1 },
        { q: "A fills=5h, B fills=10h. A open 2h alone, B joins. Total?", options: ["3h", "3.5h", "4h", "4.5h"], answer: 2 },
        { q: "A fills 1/3 in 2h. Total?", options: ["5h", "6h", "7h", "8h"], answer: 1 },
        { q: "A fills 1/4 in 3h, B empties 1/6 in 2h. Net fraction in 1h?", options: ["1/12", "1/6", "1/9", "1/18"], answer: 3 },
        { q: "Tank filled 2/5 by A in 2h. B fills remaining in 3h. B's rate?", options: ["1/5/h", "1/4.5/h", "1/5.4/h", "1/6/h"], answer: 0 },
        { q: "A fills 1/5 in 1h, B fills 1/6 in 1h. Together full in?", options: ["30/11h", "3h", "11/30h", "4h"], answer: 0 },
        { q: "A fills in 4h, B empties 1/10/h. Net time to fill?", options: ["6.67h", "7h", "7.5h", "8h"], answer: 0 },
        { q: "A=6h, B=9h. Both open. Time?", options: ["3h", "3.6h", "4h", "4.5h"], answer: 1 },
        { q: "A fills 1/3, B fills 1/4. Both open 1h, then only A. Total time?", options: ["2.25h", "2.5h", "2.75h", "3h"], answer: 0 },
        { q: "Pipe fills in 12h. Leak empties in 20h. Net time to fill?", options: ["25h", "28h", "30h", "32h"], answer: 2 },
        { q: "A=4h, B=6h, C=12h. All open. Time?", options: ["1.5h", "2h", "2.5h", "3h"], answer: 1 },
        { q: "A fills tank in 3h, empties in 7h (both open). Net time?", options: ["5h", "5.25h", "5.5h", "6h"], answer: 1 },
        { q: "A fills 1/2 in 3h, B fills 1/3 in 2h. Together fill rate/h?", options: ["1/3", "5/12", "7/12", "1/2"], answer: 1 },
        { q: "Three pipes 6h, 8h, 12h. Net time?", options: ["2.4h", "2.67h", "3h", "3.5h"], answer: 0 },
        { q: "Pipe A open 2h, then B joins. A=6h, B=4h. Total?", options: ["3h", "3.5h", "4h", "4.5h"], answer: 0 },
        { q: "A=8h, B=12h, C=24h (empties). Time if A+B fill, C empties?", options: ["6h", "7h", "8h", "9h"], answer: 2 },
        { q: "Leak makes full tank empty in 12h. Pipe fills in 8h. Time to fill?", options: ["20h", "22h", "24h", "28h"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 2 – Elimination Round",
      difficulty: "Hard",
      questions: [
        { q: "A=1/5/h, B=1/6/h. Full in?", options: ["30/11h", "3h", "11/30h", "4h"], answer: 0 },
        { q: "A fills in 4h, B empties 1/10/h. Net time?", options: ["6.67h", "7h", "7.5h", "8h"], answer: 0 },
        { q: "A=6h, B=9h. Both open. Time?", options: ["3h", "3.6h", "4h", "4.5h"], answer: 1 },
        { q: "A fills 1/3 in 2h, B empties 1/6 in 1h. Net after 3h?", options: ["0", "1/6", "1/4", "1/3"], answer: 0 },
        { q: "A=10h, B=12h, C empties=15h. Net time?", options: ["10h", "12h", "60/7h", "8h"], answer: 2 },
        { q: "Tank 3/4 full. Pipe fills in 8h. Time to fill rest?", options: ["1.5h", "2h", "2.5h", "3h"], answer: 1 },
        { q: "A fills 1/4 in 1h, B empties 1/8 in 1h. Net after 4h?", options: ["1/4", "1/2", "3/4", "1"], answer: 0 },
        { q: "Leak empties full tank in 8h. Pipe fills in 6h. Net?", options: ["24h", "28h", "30h", "32h"], answer: 0 },
        { q: "A=5h, B=7h. Together?", options: ["35/12h", "3h", "12/35h", "4h"], answer: 0 },
        { q: "A=4h, B=6h, C=12h. All open. Time?", options: ["1.5h", "2h", "2.5h", "3h"], answer: 1 },
        { q: "A=6h, opens 1h, then B (=4h) joins. Total time?", options: ["3h", "3.33h", "4h", "4.5h"], answer: 0 },
        { q: "A=8h, B=12h. Open alternately 1h each, A starts. Total?", options: ["9.33h", "9.6h", "10h", "10.5h"], answer: 1 },
        { q: "A = 3/8 full in 3h. Total?", options: ["6h", "7h", "8h", "9h"], answer: 2 },
        { q: "A fills at 10L/min, B at 15L/min. Tank = 600L. Time?", options: ["20min", "22min", "24min", "26min"], answer: 2 },
        { q: "Three pipes: 6h, 8h, 12h. Net rate/h?", options: ["5/12", "7/24", "1/2", "3/8"], answer: 0 },
        { q: "A=9h, B=12h. A works 3h alone, then B joins. Total?", options: ["6h", "6.5h", "7h", "7.5h"], answer: 1 },
        { q: "A fills=10h, B empties=12h. After 6h, B closed. Additional time?", options: ["0.5h", "1h", "1.5h", "2h"], answer: 1 },
        { q: "Pipe fills 2/3 in 4h. Full time?", options: ["5h", "6h", "7h", "8h"], answer: 1 },
        { q: "A=5h, B=8h, C=10h. Together?", options: ["2.35h", "2.5h", "2.67h", "3h"], answer: 1 },
        { q: "A fills in 6h. Halfway, leak opens (empties in 12h). Total time?", options: ["6h", "7h", "8h", "9h"], answer: 2 },
      ]
    }
  ]
};

export const DI_TOPIC = {
  name: "Data Interpretation",
  lessons: ["What is DI?", "Tables & Bar Graphs", "Pie Charts", "Line Graphs", "Mixed Graph Problems"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – What is Data Interpretation?",
      body: `Calm mind rakho — data khud samajh mein aa jaayega. 🧘

🔹 DI = Analyzing tables, charts, graphs to extract insights

📌 Common DI Types:
   📊 Tables     – Numbers in rows & columns
   📊 Bar Graphs – Comparison between categories
   📊 Line Graphs– Trend over time
   🥧 Pie Charts  – Percentage / proportion
   📊 Mixed       – Combination of any

📌 Key Formulas Used in DI:
   Percentage = (Part/Total) × 100
   Average = Sum / Count
   % Increase = (New−Old)/Old × 100
   Ratio = a:b = a/b

🧠 MathGenZ AI Tip: DI mein speed bahut important hai. Calculation shortcuts yaad rakho!`,
    },
    {
      title: "📘 Lesson 2 – Tables & Bar Graphs",
      body: `📌 Tables:
   Read row labels and column labels first
   Find required cell value
   Calculate %, average, ratio as needed

👉 Sales Table: Jan=100, Feb=120, Mar=80
   Average = (100+120+80)/3 = 100
   % increase Jan→Feb = (20/100)×100 = 20%

📌 Bar Graphs:
   Each bar represents a category or time period
   Height = value

   Comparison: pick highest/lowest bar
   % change: (new−old)/old × 100

📌 Common Question Patterns:
✅ "Find total" → add all values
✅ "Find average" → total/count
✅ "Find ratio" → value1 : value2 (simplify)
✅ "% of total" → (value/total) × 100

🧠 MathGenZ AI Tip: Always scan the TOTAL first before solving!`,
    },
    {
      title: "📘 Lesson 3 – Pie Charts",
      body: `📌 Pie Chart Basics:
   Full circle = 100% = 360°
   Angle for x% = x × 3.6°

👉 25% sector → angle = 25×3.6 = 90°

📌 Finding value from pie chart:
   Value = Total × (% / 100)

👉 Pie chart shows A=30%. Total=1000. A's value = 300

📌 Finding total from one segment:
   If A = 120 and A% = 25%
   Total = 120 / 0.25 = 480

📌 Ratio from pie chart:
   Ratio of two sectors = ratio of their percentages or angles

👉 Sector A = 40%, Sector B = 30%
   Ratio A:B = 4:3

🧠 MathGenZ AI Tip: Pie chart = percentage problems. Use Part/Total formula!`,
    },
    {
      title: "📘 Lesson 4 – Line Graphs & Trend Analysis",
      body: `📌 Line Graph: Shows TREND over time

   X-axis = time (months, years)
   Y-axis = value (sales, price, etc.)

📌 Key Analysis:
   Increasing trend = values going up
   Decreasing trend = values going down
   Flat line = no change

📌 Calculations on Line Graphs:
   % Change = (New − Old) / Old × 100
   Average over period = Sum / Number of periods
   Maximum change = find biggest gap between consecutive points

👉 Revenue: 2020=100, 2021=120, 2022=110, 2023=150
   Max increase: 2022→2023 = 40 units = 36.36%
   Average = (100+120+110+150)/4 = 120

🧠 MathGenZ AI Tip: Line graphs mein always identify the TREND first!`,
    },
    {
      title: "📘 Lesson 5 – Mixed DI & Speed Tips",
      body: `📌 Mixed Graph Strategy:
   1. Read all graph labels first (x-axis, y-axis, legend)
   2. Note units (₹, %, count, kg etc.)
   3. Identify what's being asked: %, ratio, average, total
   4. Use elimination method in MCQ — rough estimates work!
   5. Cross-verify with totals

📌 Common Placement DI Formulas:
   % of total = (part/total) × 100
   Ratio = a:b → simplify by GCD
   Average = sum/count
   Growth rate = (new−old)/old × 100

🧠 MathGenZ AI Quick Tips:
✅ Always read total values first
✅ Check units (₹, %, number)
✅ Use elimination in MCQ
✅ Calculate %, ratios, averages first
✅ Cross-verify with totals

📌 DI Speed Tricks:
   10% of any number = move decimal left 1 place
   1% = move decimal left 2 places
   For pie chart: multiply % by total and divide by 100`,
    },
  ],
  questions: [
    { q: "Table: 5 products sales = 100,120,80,150,50. Total?", options: ["490", "500", "510", "520"], answer: 1 },
    { q: "Pie chart shows 25% for A. Total = 200. A's value?", options: ["40", "50", "60", "70"], answer: 1 },
    { q: "Revenue: Jan=100, Feb=120. % increase?", options: ["15%", "18%", "20%", "25%"], answer: 2 },
    { q: "Angle in pie chart for 30%?", options: ["90°", "100°", "108°", "120°"], answer: 2 },
    { q: "Table: 5 students marks 70,80,90,60,50. Average?", options: ["68", "70", "72", "75"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium Level – 20 Questions",
      difficulty: "Medium",
      questions: [
        { q: "Profit 5 months: 100,120,80,150,90k. Average?", options: ["100k", "108k", "110k", "112k"], answer: 1 },
        { q: "Pie: A=20%,B=30%,C=25%,D=25%. Total=400. C items?", options: ["80", "90", "100", "120"], answer: 2 },
        { q: "Bar: North=200, East=500. Ratio North:East?", options: ["2:5", "1:3", "2:3", "1:2"], answer: 0 },
        { q: "Students: 20+15, 25+20, 30+25 (B+G per class). Total?", options: ["125", "130", "135", "140"], answer: 2 },
        { q: "Revenue: Jan=100,Feb=120,Mar=140,Apr=160. Average?", options: ["120", "125", "130", "135"], answer: 2 },
        { q: "Pie: A=1/4, B=1/2, C=1/4. Total=400. Sector B?", options: ["150", "175", "200", "225"], answer: 2 },
        { q: "Units sold: 50,60,55,65,70. Average?", options: ["58", "60", "62", "64"], answer: 1 },
        { q: "Production: day1=100, day4=250. % increase?", options: ["120%", "140%", "150%", "160%"], answer: 2 },
        { q: "Students 3 branches: 40,50,60. % of branch 2?", options: ["30%", "32%", "33.33%", "35%"], answer: 2 },
        { q: "Pie total=500. A=30%,B=40%,C=30%. B items?", options: ["150", "175", "200", "225"], answer: 2 },
        { q: "Expenses per month: 5000,6000,5500,6500. Average?", options: ["5700", "5750", "5800", "5900"], answer: 1 },
        { q: "Scores: 70,80,90,60,50. Average?", options: ["68", "70", "72", "75"], answer: 1 },
        { q: "A=120 units, 30% of total. Total?", options: ["350", "380", "400", "420"], answer: 2 },
        { q: "Employees per dept: 10,20,30,40. Total?", options: ["90", "95", "100", "105"], answer: 2 },
        { q: "Stock prices: 100,120,110,130. Average?", options: ["110", "112.5", "115", "120"], answer: 1 },
        { q: "Sales: 200,300,400,500. Diff between max & min?", options: ["250", "275", "300", "325"], answer: 2 },
        { q: "Marks: 50,60,70,80,90. % above 70?", options: ["30%", "35%", "40%", "45%"], answer: 2 },
        { q: "4 groups 25% each. Total=400. Group 1?", options: ["80", "90", "100", "110"], answer: 2 },
        { q: "Production: 120,130,140,150. Average?", options: ["130", "132.5", "135", "140"], answer: 2 },
        { q: "Revenue: 500,600,700,800. % increase 1st to 4th?", options: ["50%", "55%", "60%", "65%"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 1 – Advanced DI",
      difficulty: "Hard",
      questions: [
        { q: "Population: A=200k,B=250k,C=300k,D=150k. B's %?", options: ["25%", "27.78%", "30%", "32%"], answer: 1 },
        { q: "Pie: 5 products 20%,25%,15%,10%,30%. Total=400. Product 5?", options: ["100", "110", "120", "130"], answer: 2 },
        { q: "Sales: 100,150,200,250,300. Average?", options: ["180", "190", "200", "210"], answer: 2 },
        { q: "Profit 3 branches: 100k,120k,150k. Branch 1 % of total?", options: ["26.5%", "27.0%", "27.03%", "27.5%"], answer: 2 },
        { q: "Pie: A=40% class, B=120 students. Total?", options: ["250", "275", "300", "350"], answer: 2 },
        { q: "Salaries: 20,25,30,35,40k. Average?", options: ["28k", "29k", "30k", "31k"], answer: 2 },
        { q: "Units: 100→180 over 5 days. % increase?", options: ["70%", "75%", "80%", "85%"], answer: 2 },
        { q: "Population: 200k→220k→240k. % over 2 years?", options: ["18%", "20%", "22%", "24%"], answer: 1 },
        { q: "Bar: 5 items sales 100,150,120,80,50. Ratio max:min?", options: ["2:1", "3:1", "3:2", "4:1"], answer: 1 },
        { q: "Table: 4 depts profit 100,200,300,400k. Dept 3 % of total?", options: ["25%", "28%", "30%", "32%"], answer: 2 },
        { q: "Line graph: 100,125,150,175,200. Average?", options: ["145", "148", "150", "155"], answer: 2 },
        { q: "Bar chart: quarterly 200,250,300,350. Total annual?", options: ["1000", "1050", "1100", "1200"], answer: 2 },
        { q: "Pie: sector A=60°. Total items=360. Sector A?", options: ["50", "55", "60", "65"], answer: 2 },
        { q: "Table: 5 months 50,60,70,80,90 units. Highest vs lowest?", options: ["30", "35", "40", "45"], answer: 2 },
        { q: "Revenue grew: 2020=500k,2021=600k,2022=750k. 2020 to 2022 growth%?", options: ["40%", "45%", "50%", "55%"], answer: 2 },
        { q: "Pie: 5 equal sectors. Total=500. Each sector?", options: ["80", "90", "100", "110"], answer: 2 },
        { q: "Profits: 5 years 10,12,15,18,20 lakhs. Average?", options: ["14", "14.5", "15", "15.5"], answer: 2 },
        { q: "Sales Jan=100, Apr=160. % change?", options: ["55%", "58%", "60%", "65%"], answer: 2 },
        { q: "Table: pass% in 3 subjects 70,75,80. Average pass%?", options: ["74%", "75%", "76%", "77%"], answer: 1 },
        { q: "Pie: C sector = 2/5. Total=500. C units?", options: ["175", "190", "200", "210"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert Set 2 – Consulting Round DI",
      difficulty: "Hard",
      questions: [
        { q: "Pie: A=1/5,B=2/5,C=2/5. Total=500. C units?", options: ["175", "190", "200", "210"], answer: 2 },
        { q: "Production: 120,150,180,200,220. Average?", options: ["170", "172", "174", "176"], answer: 2 },
        { q: "Revenue Jan=100,Apr=180. % increase?", options: ["75%", "78%", "80%", "82%"], answer: 2 },
        { q: "Students passed: Maths=40,Phys=50,Chem=60. Total?", options: ["130", "140", "150", "160"], answer: 2 },
        { q: "Bar: 6 months 100,110,120,130,140,150. Total?", options: ["720", "740", "750", "780"], answer: 2 },
        { q: "Pie: 40%=600 units. Total?", options: ["1400", "1450", "1500", "1550"], answer: 2 },
        { q: "Table: company revenue 5 years: 10,12,15,18,20cr. Growth?", options: ["95%", "98%", "100%", "102%"], answer: 2 },
        { q: "Bar: A=150,B=200,C=250. B is what % of total?", options: ["30%", "31%", "32.67%", "35%"], answer: 2 },
        { q: "Marks: 5 students 55,65,75,85,95. % above 70?", options: ["50%", "55%", "60%", "65%"], answer: 2 },
        { q: "Pie: sector=108°. % of total?", options: ["28%", "30%", "32%", "35%"], answer: 1 },
        { q: "Revenue 4 quarters: 150,200,250,300. % change Q1 to Q4?", options: ["90%", "95%", "100%", "105%"], answer: 2 },
        { q: "Table: 5 products 20,30,40,50,60. Ratio product 2 : product 5?", options: ["1:2", "3:5", "3:6", "2:4"], answer: 0 },
        { q: "Bar graph: sales tripled from year 1. If year 1=50, year 4?", options: ["130", "140", "150", "160"], answer: 2 },
        { q: "Pie: 5 sectors. If sector A = 90°, its percentage?", options: ["22%", "24%", "25%", "27%"], answer: 2 },
        { q: "4 regions: N=25%,S=35%,E=20%,W=20%. Total=2000 items. South region?", options: ["650", "680", "700", "720"], answer: 2 },
        { q: "Monthly profit: 5k,8k,10k,7k,9k,11k. Average?", options: ["8k", "8.33k", "8.5k", "9k"], answer: 1 },
        { q: "Growth: 100 → 200 over 4 years. CAGR%?", options: ["18%", "18.9%", "19%", "20%"], answer: 1 },
        { q: "Table: 3 employees sales 120,180,240. Average?", options: ["170", "175", "180", "185"], answer: 2 },
        { q: "Line graph: 5 values 20,25,30,35,40. Increase from 1st to 5th?", options: ["80%", "90%", "100%", "110%"], answer: 2 },
        { q: "Bar: exports 5 years 50,60,70,80,100. Year 5 vs Year 1 % increase?", options: ["90%", "95%", "100%", "105%"], answer: 2 },
      ]
    }
  ]
};