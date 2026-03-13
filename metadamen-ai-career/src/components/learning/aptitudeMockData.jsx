// ─── Aptitude Placement Mock Tests ───────────────────────────────────────────
// Three timed mock tests simulating TCS, Infosys, Accenture, Wipro, Cognizant patterns

export const MOCK_TEST_SET1 = {
  id: "set1",
  label: "Aptitude Mock Test 1",
  company: "Wipro / Infosys Pattern",
  duration: 25, // minutes
  totalQuestions: 20,
  passingScore: 88,
  questions: [
    { id: 1, q: "Find the LCM of 12 and 18.", options: ["24", "36", "48", "72"], answer: 1 },
    { id: 2, q: "What is 15% of 480?", options: ["60", "68", "72", "75"], answer: 2 },
    { id: 3, q: "A can do a job in 10 days, B in 15 days. Together they complete in?", options: ["5 days", "6 days", "7 days", "8 days"], answer: 1 },
    { id: 4, q: "CP = ₹500, SP = ₹600. Profit %?", options: ["15%", "20%", "25%", "30%"], answer: 1 },
    { id: 5, q: "A train 200m long passes a pole in 10 seconds. Speed in km/h?", options: ["60", "72", "80", "90"], answer: 1 },
    { id: 6, q: "HCF of 24 and 36 is:", options: ["6", "8", "12", "18"], answer: 2 },
    { id: 7, q: "Simple interest on ₹2000 at 10% p.a. for 3 years?", options: ["₹400", "₹500", "₹600", "₹700"], answer: 2 },
    { id: 8, q: "Ratio A:B = 3:5. Total = 480. Find A.", options: ["150", "160", "170", "180"], answer: 3 },
    { id: 9, q: "Pipe A fills tank in 6 hours, Pipe B in 4 hours. Together?", options: ["2 hours", "2.4 hours", "3 hours", "3.5 hours"], answer: 1 },
    { id: 10, q: "If 20% of x = 80, then x = ?", options: ["350", "380", "400", "420"], answer: 2 },
    { id: 11, q: "Downstream speed = 14 km/h, upstream = 10 km/h. Stream speed?", options: ["1 km/h", "2 km/h", "3 km/h", "4 km/h"], answer: 1 },
    { id: 12, q: "Find digital sum of 9875.", options: ["1", "2", "3", "4"], answer: 1 },
    { id: 13, q: "Remainder when 125 is divided by 7?", options: ["1", "2", "3", "4"], answer: 3 },
    { id: 14, q: "CI on ₹1000 at 10% p.a. for 2 years?", options: ["₹200", "₹210", "₹220", "₹250"], answer: 1 },
    { id: 15, q: "Speed = 72 km/h. Convert to m/s.", options: ["16 m/s", "18 m/s", "20 m/s", "24 m/s"], answer: 2 },
    { id: 16, q: "Average of 10, 20, 30, 40, 50?", options: ["25", "28", "30", "35"], answer: 2 },
    { id: 17, q: "In how many ways can 4 students sit in a row?", options: ["12", "16", "20", "24"], answer: 3 },
    { id: 18, q: "Probability of getting a head in one toss of a coin?", options: ["1/4", "1/3", "1/2", "2/3"], answer: 2 },
    { id: 19, q: "Find the HCF of 12, 18, and 24.", options: ["3", "4", "6", "12"], answer: 2 },
    { id: 20, q: "If a number increased by 20% gives 360, original number?", options: ["280", "290", "300", "310"], answer: 2 },
  ]
};

export const MOCK_TEST_SET2 = {
  id: "set2",
  label: "Aptitude Mock Test 2",
  company: "Accenture / Cognizant / HCL Pattern",
  duration: 30,
  totalQuestions: 20,
  passingScore: 88,
  questions: [
    { id: 1, q: "Two numbers have HCF = 12 and LCM = 180. One number is 36. Find the other.", options: ["48", "54", "60", "72"], answer: 2 },
    { id: 2, q: "A boat travels 30 km downstream in 2 hours and returns upstream in 3 hours. Find boat speed.", options: ["10 km/h", "12 km/h", "12.5 km/h", "15 km/h"], answer: 2 },
    { id: 3, q: "Price increased 20% then decreased 10%. Net change?", options: ["+8%", "+10%", "+12%", "+6%"], answer: 0 },
    { id: 4, q: "A shopkeeper marks 30% above CP and gives 10% discount. Profit %?", options: ["15%", "17%", "18%", "20%"], answer: 1 },
    { id: 5, q: "Two pipes A and B fill a tank in 6h and 9h. C empties in 12h. All open. Time?", options: ["4h", "4.5h", "5h", "6h"], answer: 0 },
    { id: 6, q: "Find remainder when 7^100 is divided by 6.", options: ["0", "1", "2", "5"], answer: 1 },
    { id: 7, q: "Solve: log₂(x−1) + log₂(x−3) = 3. Find x.", options: ["4", "5", "6", "7"], answer: 1 },
    { id: 8, q: "In how many ways can the letters of APPLE be arranged?", options: ["60", "80", "100", "120"], answer: 0 },
    { id: 9, q: "CI on ₹5000 at 8% p.a. for 2 years (annual compounding)?", options: ["₹820", "₹832", "₹850", "₹864"], answer: 1 },
    { id: 10, q: "A man rows 9 km upstream in 3h and 9 km downstream in 1.5h. Stream speed?", options: ["1 km/h", "1.5 km/h", "2 km/h", "2.5 km/h"], answer: 1 },
    { id: 11, q: "Find digital sum of 34567 × 89. (Use: find digit sums first)", options: ["3", "5", "7", "9"], answer: 3 },
    { id: 12, q: "A and B can do a work in 12 and 18 days. A works 4 days, then B joins. Days for B to finish remaining?", options: ["5 days", "6 days", "7 days", "8 days"], answer: 2 },
    { id: 13, q: "Find smallest number divisible by 8, 12 and 15 leaving remainder 2.", options: ["120", "122", "125", "128"], answer: 1 },
    { id: 14, q: "Ratio A:B = 5:7 and B:C = 3:4. Find A:C.", options: ["5:8", "15:28", "10:21", "5:4"], answer: 1 },
    { id: 15, q: "P = ₹2000, R = 10%, T = 3 years. Find difference between CI and SI.", options: ["₹60", "₹62", "₹64", "₹66"], answer: 0 },
    { id: 16, q: "A train 300m long crosses a platform 200m long in 25 seconds. Train speed?", options: ["18 m/s", "19 m/s", "20 m/s", "22 m/s"], answer: 2 },
    { id: 17, q: "What is probability that 3 random numbers from 1–10 are in AP?", options: ["1/8", "1/10", "2/15", "1/12"], answer: 2 },
    { id: 18, q: "Find number of digits in 2^100. (log₂ = 0.3010)", options: ["30", "31", "32", "33"], answer: 1 },
    { id: 19, q: "Three bells ring at 12, 15 and 18 minutes intervals. When do they ring together?", options: ["90 min", "120 min", "150 min", "180 min"], answer: 3 },
    { id: 20, q: "Arrange letters of SUCCESS. Distinct arrangements?", options: ["2520", "3360", "5040", "7560"], answer: 0 },
  ]
};

export const MOCK_TEST_SET3 = {
  id: "set3",
  label: "Aptitude Mock Test 3",
  company: "TCS / Cisco / Oracle / JP Morgan Pattern",
  duration: 35,
  totalQuestions: 20,
  passingScore: 88,
  questions: [
    { id: 1, q: "If a:b = 5:7 and b:c = 3:4, find a:c.", options: ["5:7", "15:28", "10:14", "5:4"], answer: 1 },
    { id: 2, q: "Find remainder when 17^100 is divided by 16.", options: ["0", "1", "2", "15"], answer: 1 },
    { id: 3, q: "Find LCM of 72, 120, and 180.", options: ["360", "480", "540", "720"], answer: 0 },
    { id: 4, q: "HCF of two numbers is 18 and product is 11664. Find LCM.", options: ["584", "626", "648", "672"], answer: 2 },
    { id: 5, q: "A can complete work in 12 days, B in 18 days. They work together for 4 days, then B leaves. How many more days for A?", options: ["4 days", "4.67 days", "5 days", "5.33 days"], answer: 3 },
    { id: 6, q: "Two trains 200m and 150m move in opposite directions at 60 km/h and 90 km/h. Time to cross each other (seconds)?", options: ["10.5 sec", "12.6 sec", "14.4 sec", "16.2 sec"], answer: 0 },
    { id: 7, q: "Boat: 30 km upstream in 5 hours, 30 km downstream in 3 hours. Speed of boat in still water?", options: ["7 km/h", "8 km/h", "9 km/h", "10 km/h"], answer: 1 },
    { id: 8, q: "One pipe fills tank in 6 hours, another empties in 9 hours. Both open. Time to fill?", options: ["14h", "16h", "18h", "20h"], answer: 2 },
    { id: 9, q: "Find number of digits in 2^100. (log 2 = 0.3010)", options: ["29", "30", "31", "32"], answer: 2 },
    { id: 10, q: "Solve log₃(x−1) + log₃(x−3) = 2. Find x.", options: ["4", "5", "6", "7"], answer: 2 },
    { id: 11, q: "Revenue of 5 departments: A=120, B=150, C=180, D=130, E=220 crores. Dept E's contribution %?", options: ["25%", "27.5%", "28%", "27.16%"], answer: 1 },
    { id: 12, q: "Revenue B increases 20%. New total revenue (original total = 800 cr)?", options: ["820", "830", "830", "830"], answer: 1 },
    { id: 13, q: "8 people sit at a circular table. A sits opposite C, B is 2nd right of A. Who sits immediate right of E if D is between B and E?", options: ["A", "B", "F", "G"], answer: 2 },
    { id: 14, q: "All engineers are logical. Some logical are analysts. No analyst is careless. Which conclusion follows? I: Some engineers are analysts. II: Some logical are not careless.", options: ["Only I", "Only II", "Both I and II", "Neither"], answer: 1 },
    { id: 15, q: "If SYSTEM = TZTUFN and MARKET = NBSLFU, what is code for CLOUD?", options: ["DMPVE", "CLPUD", "DMPUD", "EMPVE"], answer: 0 },
    { id: 16, q: "Identify the error: 'Each of the students (A) were given (B) a separate assignment (C) by the professor (D).'", options: ["A", "B", "C", "D"], answer: 1 },
    { id: 17, q: "Which weakens: 'Company implements 4-day work week to increase productivity. Employees working fewer days = more motivated.'?", options: ["Employees use extra day for part-time", "Some depts need 24/7 coverage", "Productivity depends more on management than hours", "Employees prefer flexible schedules"], answer: 2 },
    { id: 18, q: "In how many distinct ways can SUCCESS be arranged?", options: ["2520", "3360", "5040", "7560"], answer: 0 },
    { id: 19, q: "Three distinct numbers chosen from 1–10. Probability they form an AP?", options: ["1/12", "2/15", "1/10", "3/20"], answer: 1 },
    { id: 20, q: "Find the LCM of 16, 24 and 36.", options: ["144", "168", "192", "216"], answer: 0 },
  ]
};

export const ALL_MOCK_TESTS = [MOCK_TEST_SET1, MOCK_TEST_SET2, MOCK_TEST_SET3];