// ─── SQL Curriculum Data ──────────────────────────────────────────────────────

export const SQL_BASICS_TOPIC = {
  id: "sql-basics",
  name: "Getting Started with SQL",
  lessons: ["What is SQL", "DDL Commands", "DML Commands", "Basic SELECT Queries"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – SQL Fundamentals & DDL",
      body: `🔹 SQL (Structured Query Language) = Standard language to communicate with relational databases.

📌 SQL Categories:
• DDL (Data Definition Language): CREATE, ALTER, DROP, TRUNCATE
• DML (Data Manipulation Language): INSERT, UPDATE, DELETE, SELECT
• DCL (Data Control Language): GRANT, REVOKE
• TCL (Transaction Control Language): COMMIT, ROLLBACK, SAVEPOINT
• DQL (Data Query Language): SELECT (sometimes separate category)

📌 DDL Commands:
CREATE TABLE:
  CREATE TABLE Students (
    id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    age INT,
    dept VARCHAR(30) DEFAULT 'CS'
  );

ALTER TABLE:
  ALTER TABLE Students ADD COLUMN email VARCHAR(100);
  ALTER TABLE Students DROP COLUMN age;
  ALTER TABLE Students MODIFY COLUMN name VARCHAR(100);

DROP vs TRUNCATE:
  DROP TABLE Students;        -- removes table + structure
  TRUNCATE TABLE Students;    -- removes all data, keeps structure
  DELETE FROM Students;       -- removes data row by row (can use WHERE)

📌 Data Types:
INT, BIGINT, SMALLINT | VARCHAR(n), CHAR(n), TEXT
FLOAT, DOUBLE, DECIMAL(p,s) | DATE, TIME, DATETIME, TIMESTAMP
BOOLEAN | BLOB, CLOB

📌 Constraints:
PRIMARY KEY | FOREIGN KEY | NOT NULL | UNIQUE | CHECK | DEFAULT

🧠 Tip: TRUNCATE is faster than DELETE (no row-by-row logging, can't rollback in MySQL)!`,
    },
    {
      title: "📘 Lesson 2 – SELECT Queries & Filtering",
      body: `📌 Basic SELECT:
  SELECT * FROM Employees;
  SELECT name, salary FROM Employees;
  SELECT DISTINCT dept FROM Employees;

📌 WHERE Clause:
  SELECT * FROM Employees WHERE salary > 50000;
  SELECT * FROM Employees WHERE dept = 'IT' AND age < 30;
  SELECT * FROM Employees WHERE name LIKE 'A%';  -- starts with A
  SELECT * FROM Employees WHERE salary BETWEEN 40000 AND 80000;
  SELECT * FROM Employees WHERE dept IN ('IT', 'HR', 'Finance');
  SELECT * FROM Employees WHERE manager_id IS NULL;
  SELECT * FROM Employees WHERE name LIKE '%son';  -- ends with son

📌 ORDER BY:
  SELECT * FROM Employees ORDER BY salary DESC;
  SELECT * FROM Employees ORDER BY dept ASC, salary DESC;

📌 LIMIT / TOP:
  SELECT * FROM Employees LIMIT 10;              -- MySQL/PostgreSQL
  SELECT TOP 10 * FROM Employees;               -- SQL Server
  SELECT * FROM Employees FETCH FIRST 10 ROWS ONLY;  -- Oracle/Standard SQL

📌 Aggregate Functions:
  SELECT COUNT(*) FROM Employees;
  SELECT MAX(salary), MIN(salary), AVG(salary), SUM(salary) FROM Employees;
  SELECT COUNT(DISTINCT dept) FROM Employees;

📌 GROUP BY + HAVING:
  SELECT dept, COUNT(*), AVG(salary)
  FROM Employees
  GROUP BY dept
  HAVING AVG(salary) > 60000;

  Note: WHERE filters rows BEFORE grouping
        HAVING filters AFTER grouping (on aggregate result)

🧠 Cheat:
WHERE → filter rows | GROUP BY → group | HAVING → filter groups
ORDER BY → sort | LIMIT → restrict output count`,
    },
  ],
  questions: [
    { q: "Which SQL command removes a table completely including its structure?", options: ["DELETE", "TRUNCATE", "DROP", "REMOVE"], answer: 2 },
    { q: "HAVING clause is used to filter:", options: ["Individual rows", "Groups (after GROUP BY)", "Tables", "Columns"], answer: 1 },
    { q: "SELECT DISTINCT returns:", options: ["First occurrence only", "Unique values only", "Sorted values", "All values"], answer: 1 },
    { q: "Which operator checks for NULL values?", options: ["= NULL", "== NULL", "IS NULL", "NULL ="], answer: 2 },
    { q: "GROUP BY is used to:", options: ["Sort results", "Filter rows", "Group rows by a column for aggregation", "Join tables"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (SQL Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Find 2nd highest salary: SELECT MAX(salary) FROM emp WHERE salary < ?", options: ["(SELECT MIN(salary) FROM emp)", "(SELECT MAX(salary) FROM emp)", "(SELECT AVG(salary) FROM emp)", "(SELECT salary FROM emp LIMIT 1)"], answer: 1 },
        { q: "LIKE 'A_B' matches:", options: ["Any string starting with A and ending B", "A then any one char then B", "AB exactly", "A or B"], answer: 1 },
        { q: "Which DDL command belongs to TCL?", options: ["CREATE", "ALTER", "COMMIT", "SELECT"], answer: 2 },
        { q: "DELETE FROM emp vs TRUNCATE TABLE emp:", options: ["Same effect", "DELETE can have WHERE, TRUNCATE cannot", "TRUNCATE is slower", "DELETE keeps structure, TRUNCATE drops"], answer: 1 },
        { q: "Find employees with no manager: SELECT * FROM emp WHERE manager_id ?", options: ["= 0", "= NULL", "IS NULL", "NOT NULL"], answer: 2 },
        { q: "BETWEEN 10 AND 20 includes:", options: ["11 to 19 only", "10 and 20 (inclusive)", "10 to 19", "11 to 20"], answer: 1 },
        { q: "Dept with more than 5 employees: SELECT dept, COUNT(*) FROM emp GROUP BY dept HAVING COUNT(*) ?", options: ["> 4", "> 5", ">= 5", "= 5"], answer: 1 },
        { q: "CHAR(10) vs VARCHAR(10): CHAR always stores:", options: ["Variable length", "Exactly 10 characters (pads with spaces)", "At most 10", "Up to 10 without padding"], answer: 1 },
        { q: "SELECT TOP 3 salary FROM emp ORDER BY salary DESC gives:", options: ["3 lowest", "3 highest", "Random 3", "3 average"], answer: 1 },
        { q: "IN operator is shorthand for:", options: ["Multiple AND conditions", "Multiple OR conditions with =", "BETWEEN range", "LIKE pattern"], answer: 1 },
        { q: "AUTO_INCREMENT (MySQL) or SERIAL (PostgreSQL) is used for:", options: ["Random IDs", "Auto-generated sequential IDs", "UUID generation", "Date auto-fill"], answer: 1 },
        { q: "NULL comparison: NULL = NULL returns:", options: ["TRUE", "FALSE", "NULL (unknown)", "Error"], answer: 2 },
        { q: "ALTER TABLE to change column data type:", options: ["ALTER TABLE t CHANGE col", "ALTER TABLE t MODIFY COLUMN col NEW_TYPE", "ALTER TABLE t UPDATE col", "ALTER TABLE t RENAME col"], answer: 1 },
        { q: "CHECK constraint ensures:", options: ["Uniqueness", "Not null", "Value satisfies condition", "Foreign key"], answer: 2 },
        { q: "DEFAULT constraint sets:", options: ["Value if NULL inserted", "Value automatically if none provided", "Minimum value", "Maximum value"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced SQL Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "ROLLUP in GROUP BY generates:", options: ["Subtotals only", "Grand total + subtotals (hierarchy)", "Cross totals", "Same as CUBE"], answer: 1 },
        { q: "CUBE in GROUP BY generates:", options: ["Only grand total", "All possible GROUP BY combinations", "Linear subtotals", "Same as ROLLUP"], answer: 1 },
        { q: "GROUPING SETS allows:", options: ["Sorting groups", "Multiple GROUP BY in single query", "Aggregation without grouping", "HAVING without GROUP BY"], answer: 1 },
        { q: "EXPLAIN/EXPLAIN ANALYZE in SQL shows:", options: ["Table structure", "Query execution plan and cost", "Index definitions", "Row counts only"], answer: 1 },
        { q: "Partitioning table in SQL splits:", options: ["Columns into multiple tables", "Rows into separate physical storage based on partition key", "Indexes only", "Queries"], answer: 1 },
        { q: "Horizontal partitioning (sharding) splits:", options: ["Columns", "Rows across nodes/partitions", "Indexes", "Functions"], answer: 1 },
        { q: "Materialized view vs regular view:", options: ["Same", "Materialized stores results on disk; view is virtual", "View is faster", "Both store data"], answer: 1 },
        { q: "MERGE (UPSERT) statement does:", options: ["Only insert", "Only update", "Insert if not exists, update if exists", "Delete and reinsert"], answer: 2 },
        { q: "Recursive CTE uses:", options: ["Only anchors", "WITH RECURSIVE + anchor + recursive member", "Stored procedures", "Cursors"], answer: 1 },
        { q: "Function-based index is useful when:", options: ["Indexing a column", "Query uses expression/function on column (e.g., UPPER(name))", "Primary key only", "Foreign keys"], answer: 1 },
      ]
    }
  ]
};

export const SQL_JOINS_TOPIC = {
  id: "sql-joins",
  name: "Joins, Subqueries & Advanced SQL",
  lessons: ["Types of Joins", "Subqueries & CTEs", "Window Functions", "Stored Procedures & Triggers"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – SQL Joins Mastery",
      body: `📌 SQL JOIN Types:

INNER JOIN (most common):
  Returns rows matching in BOTH tables
  SELECT e.name, d.dept_name
  FROM Employees e INNER JOIN Departments d ON e.dept_id = d.id;

LEFT (OUTER) JOIN:
  All rows from LEFT table + matching from right (NULL if no match)
  SELECT e.name, d.dept_name
  FROM Employees e LEFT JOIN Departments d ON e.dept_id = d.id;

RIGHT (OUTER) JOIN:
  All rows from RIGHT table + matching from left

FULL OUTER JOIN:
  All rows from BOTH tables (NULL for unmatched)

CROSS JOIN:
  Cartesian product (every row × every row), no ON condition

SELF JOIN:
  Table joins with itself (e.g., employee and their manager)
  SELECT e.name AS emp, m.name AS manager
  FROM Employees e JOIN Employees m ON e.manager_id = m.id;

📌 Join with Multiple Conditions:
  ON e.dept_id = d.id AND e.location = d.location

📌 Find employees with NO department (in LEFT JOIN, dept IS NULL):
  SELECT e.name FROM Employees e
  LEFT JOIN Departments d ON e.dept_id = d.id
  WHERE d.id IS NULL;

📌 NATURAL JOIN: joins on columns with same name (be careful — implicit!)

📌 Join Optimization:
  • Join on indexed columns
  • Filter (WHERE) before joining when possible
  • Smaller table on left in nested loop join

🧠 Cheat:
INNER → matching rows only
LEFT → all left + matching right
FULL OUTER → all from both
CROSS → all combinations`,
    },
    {
      title: "📘 Lesson 2 – Subqueries, CTEs & Window Functions",
      body: `📌 Subqueries:
Correlated: inner query references outer query (runs per row)
  SELECT name FROM Employees e
  WHERE salary > (SELECT AVG(salary) FROM Employees WHERE dept = e.dept);

Non-correlated: inner query independent (runs once)
  SELECT * FROM Employees WHERE salary = (SELECT MAX(salary) FROM Employees);

Scalar subquery: returns single value
EXISTS/NOT EXISTS: checks if subquery returns any rows
  SELECT name FROM Employees e
  WHERE EXISTS (SELECT 1 FROM Orders o WHERE o.emp_id = e.id);

📌 CTEs (Common Table Expressions):
  WITH cte_name AS (
    SELECT dept, AVG(salary) AS avg_sal FROM Employees GROUP BY dept
  )
  SELECT * FROM cte_name WHERE avg_sal > 60000;

Advantages: readable, reusable in query, supports recursion

📌 Window Functions (Analytics):
Syntax: function() OVER (PARTITION BY col ORDER BY col ROWS/RANGE ...)

ROW_NUMBER(): sequential number per partition
RANK(): rank with gaps (1,1,3)
DENSE_RANK(): rank without gaps (1,1,2)
NTILE(n): divide into n buckets

LAG(col, n): value n rows before current
LEAD(col, n): value n rows after current
FIRST_VALUE(col): first value in window
LAST_VALUE(col): last value in window

SUM() OVER (): running total
AVG() OVER (PARTITION BY dept): avg per dept without GROUP BY

Example:
  SELECT name, salary,
    RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rank
  FROM Employees;

🧠 Cheat:
CTE → readable multi-step query
Window functions → aggregate without collapsing rows
ROW_NUMBER → unique | RANK → gaps | DENSE_RANK → no gaps`,
    },
  ],
  questions: [
    { q: "INNER JOIN returns:", options: ["All rows from left table", "All rows from both tables", "Only matching rows from both tables", "Unmatched rows only"], answer: 2 },
    { q: "ROW_NUMBER() vs RANK(): difference when tied values:", options: ["Same behavior", "ROW_NUMBER() gives unique numbers; RANK() gives same rank with gap", "RANK() gives unique; ROW_NUMBER() has gaps", "Both give gaps"], answer: 1 },
    { q: "CTE (Common Table Expression) is defined using:", options: ["DECLARE", "WITH keyword", "AS clause only", "TEMP TABLE"], answer: 1 },
    { q: "Correlated subquery runs:", options: ["Once for entire query", "Once per row of outer query", "Only on indexed columns", "At random"], answer: 1 },
    { q: "FULL OUTER JOIN returns:", options: ["Only matching rows", "All rows from left only", "All rows from both tables including unmatched", "Cross product"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (SQL Joins Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Find department with highest average salary:", options: ["SELECT dept, MAX(AVG(salary))", "SELECT dept, AVG(salary) FROM emp GROUP BY dept ORDER BY AVG(salary) DESC LIMIT 1", "SELECT dept FROM emp WHERE salary = MAX", "Not possible in SQL"], answer: 1 },
        { q: "SELF JOIN is used to:", options: ["Duplicate a table", "Join table with itself (hierarchical data)", "Create backup", "Cross join same table"], answer: 1 },
        { q: "Find employees earning more than their department average:", options: ["Use scalar subquery", "Use correlated subquery with dept filter", "Use GROUP BY only", "Use HAVING"], answer: 1 },
        { q: "LAG(salary, 1) OVER (ORDER BY hire_date) gives:", options: ["Next row's salary", "Previous row's salary", "Current salary - 1", "Average salary"], answer: 1 },
        { q: "CROSS JOIN of tables with 5 and 3 rows returns:", options: ["5 rows", "3 rows", "15 rows", "8 rows"], answer: 2 },
        { q: "NOT EXISTS vs NOT IN: NOT IN with NULLs in subquery:", options: ["Returns all rows", "Returns no rows (NULL comparison issue)", "Returns only NULLs", "Ignores NULLs"], answer: 1 },
        { q: "DENSE_RANK() for salaries [100, 90, 90, 80]: ranks are:", options: ["1,2,2,4", "1,2,2,3", "1,1,1,2", "1,2,3,4"], answer: 1 },
        { q: "Running total of sales using window function:", options: ["SUM(sales) GROUP BY", "SUM(sales) OVER (ORDER BY date)", "SUM(sales) PARTITION BY date", "COUNT(sales)"], answer: 1 },
        { q: "Find nth highest salary using DENSE_RANK():", options: ["WHERE RANK()=n", "WHERE DENSE_RANK()=n in CTE", "ORDER BY salary LIMIT n", "GROUP BY salary HAVING COUNT=n"], answer: 1 },
        { q: "Recursive CTE requires:", options: ["UNION only", "Anchor member + recursive member + UNION ALL", "Stored procedure", "Cursor"], answer: 1 },
        { q: "EXCEPT (or MINUS) returns:", options: ["Union of two sets", "Rows in first set not in second", "Intersection", "Difference with duplicates"], answer: 1 },
        { q: "NTILE(4) OVER (ORDER BY salary) divides rows into:", options: ["4 rows", "4 equal-sized buckets (quartiles)", "4 groups by value", "Top 4 rows"], answer: 1 },
        { q: "Find employees hired in last 30 days:", options: ["WHERE hire_date > 30", "WHERE hire_date >= CURRENT_DATE - INTERVAL '30 days'", "WHERE DATEDIFF(hire_date, NOW()) = 30", "WHERE hire_date IS RECENT"], answer: 1 },
        { q: "INTERSECT returns:", options: ["All rows from both", "Rows in first set only", "Rows appearing in both sets", "Unique rows from second"], answer: 2 },
        { q: "PARTITION BY in window function:", options: ["Filters rows", "Divides result set into partitions for window calculations", "Groups rows like GROUP BY", "Sorts data"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced SQL Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Find median salary in SQL (without built-in MEDIAN):", options: ["AVG(salary)", "PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary)", "MIDDLE(salary)", "NTH_VALUE(salary, COUNT(*)/2)"], answer: 1 },
        { q: "Gaps and islands problem (find consecutive ranges) in SQL uses:", options: ["Simple GROUP BY", "ROW_NUMBER() - dense row to detect gaps", "Recursive CTE only", "LEAD/LAG only"], answer: 1 },
        { q: "Pivot table in SQL (rows to columns) uses:", options: ["TRANSPOSE function", "Conditional aggregation: MAX(CASE WHEN col=val THEN val END)", "PIVOT keyword (not standard SQL)", "B and C both possible"], answer: 3 },
        { q: "Hierarchical query (org chart) best uses:", options: ["Multiple joins", "Recursive CTE or CONNECT BY (Oracle)", "Stored procedure only", "Multiple subqueries"], answer: 1 },
        { q: "FIRST_VALUE vs LAST_VALUE: LAST_VALUE gotcha:", options: ["No gotcha", "Default frame ends at current row, need ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING", "Always correct", "Requires PARTITION BY"], answer: 1 },
        { q: "String aggregation (concatenate values in group) in SQL:", options: ["SUM(col)", "GROUP_CONCAT (MySQL) or STRING_AGG (PostgreSQL/SQL Server)", "CONCAT with GROUP BY", "Not possible"], answer: 1 },
        { q: "Slowly Changing Dimension (SCD) Type 2 in data warehouses:", options: ["Overwrites old data", "Adds new row with validity dates, keeps history", "Deletes old data", "Ignores changes"], answer: 1 },
        { q: "Row-level security in PostgreSQL uses:", options: ["Views only", "Row Security Policies (ALTER TABLE ENABLE ROW LEVEL SECURITY)", "Stored procedures", "Application layer only"], answer: 1 },
        { q: "JSON in SQL: PostgreSQL JSONB vs JSON:", options: ["Same", "JSONB is binary, indexed, faster for queries; JSON is text storage", "JSON is faster", "JSONB only for small data"], answer: 1 },
        { q: "Lateral join in SQL allows:", options: ["Joining without ON clause", "Subquery to reference columns from preceding FROM items", "Cross join optimization", "Self join shorthand"], answer: 1 },
      ]
    }
  ]
};

export const SQL_MOCK_1 = {
  id: "sql-mock1", label: "SQL Mock Test 1",
  company: "TCS / Infosys SQL Pattern", duration: 25, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "SELECT command belongs to:", options: ["DDL", "DML", "DCL", "TCL"], answer: 1 },
    { id: 2, q: "DROP TABLE removes:", options: ["Data only", "Structure only", "Both data and structure", "Indexes only"], answer: 2 },
    { id: 3, q: "INNER JOIN returns:", options: ["All left rows", "All right rows", "Only matching rows", "All rows from both"], answer: 2 },
    { id: 4, q: "GROUP BY must be used with:", options: ["ORDER BY", "WHERE", "Aggregate function", "HAVING only"], answer: 2 },
    { id: 5, q: "HAVING differs from WHERE:", options: ["Same", "HAVING filters groups; WHERE filters rows", "HAVING is faster", "WHERE works after GROUP BY"], answer: 1 },
    { id: 6, q: "NULL = NULL returns:", options: ["TRUE", "FALSE", "NULL", "Error"], answer: 2 },
    { id: 7, q: "LIKE 'A%' means:", options: ["Ends with A", "Contains A", "Starts with A", "Exactly A"], answer: 2 },
    { id: 8, q: "DISTINCT removes:", options: ["NULL rows", "Duplicate rows", "NULL values", "All columns"], answer: 1 },
    { id: 9, q: "PRIMARY KEY constraint implies:", options: ["NOT NULL only", "UNIQUE only", "Both NOT NULL and UNIQUE", "DEFAULT value"], answer: 2 },
    { id: 10, q: "ALTER TABLE is:", options: ["DML", "DDL", "TCL", "DCL"], answer: 1 },
    { id: 11, q: "Find max salary: SELECT __ FROM emp;", options: ["HIGHEST(salary)", "MAX(salary)", "TOP(salary)", "GREATEST(salary)"], answer: 1 },
    { id: 12, q: "ROLLBACK undoes:", options: ["Committed transactions", "Uncommitted transactions", "DDL changes", "All changes"], answer: 1 },
    { id: 13, q: "GRANT belongs to:", options: ["DDL", "DML", "DCL", "TCL"], answer: 2 },
    { id: 14, q: "ORDER BY default sort:", options: ["DESC", "ASC", "Random", "By PK"], answer: 1 },
    { id: 15, q: "BETWEEN 10 AND 20:", options: ["Exclusive", "Inclusive of both 10 and 20", "Only 10 to 19", "Only 11 to 20"], answer: 1 },
    { id: 16, q: "COUNT(*) counts:", options: ["Non-NULL values only", "All rows including NULL", "Distinct values only", "Only integer columns"], answer: 1 },
    { id: 17, q: "LEFT JOIN difference from INNER JOIN:", options: ["Faster", "Returns unmatched rows from left table as NULL", "Returns all right rows", "Same result"], answer: 1 },
    { id: 18, q: "TRUNCATE vs DELETE: TRUNCATE is:", options: ["Slower", "Row-by-row, supports WHERE", "Faster, removes all rows, no WHERE", "Same as DROP"], answer: 2 },
    { id: 19, q: "SAVEPOINT allows:", options: ["Rolling back to a point within transaction", "Committing partially", "Creating backup", "Nested transactions"], answer: 0 },
    { id: 20, q: "CHECK constraint example: age INT CHECK(age >= 18) prevents:", options: ["NULL age", "Age below 18", "Non-integer age", "Duplicate age"], answer: 1 },
  ]
};
export const SQL_MOCK_2 = {
  id: "sql-mock2", label: "SQL Mock Test 2",
  company: "Accenture / Cognizant SQL Pattern", duration: 30, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "ROW_NUMBER() differs from RANK() when:", options: ["No duplicates", "Tied values: ROW_NUMBER unique, RANK repeats with gap", "Tied: both same", "No difference"], answer: 1 },
    { id: 2, q: "CTE is defined with:", options: ["DECLARE", "WITH", "AS TABLE", "TEMP"], answer: 1 },
    { id: 3, q: "Correlated subquery runs:", options: ["Once", "Per row of outer query", "Per table", "Never"], answer: 1 },
    { id: 4, q: "FULL OUTER JOIN returns:", options: ["Matching only", "All left", "All right", "All from both + NULL for unmatched"], answer: 3 },
    { id: 5, q: "CROSS JOIN of 4 rows × 3 rows =", options: ["7 rows", "12 rows", "4 rows", "3 rows"], answer: 1 },
    { id: 6, q: "LAG() window function returns:", options: ["Next row's value", "Previous row's value", "First value in partition", "Average"], answer: 1 },
    { id: 7, q: "DENSE_RANK() for [100, 90, 90, 80] gives:", options: ["1,2,2,4", "1,2,2,3", "1,1,1,2", "1,2,3,4"], answer: 1 },
    { id: 8, q: "EXISTS returns:", options: ["Count of rows", "TRUE if subquery has any rows", "First row", "NULL if empty"], answer: 1 },
    { id: 9, q: "Running total uses:", options: ["SUM() GROUP BY", "SUM() OVER (ORDER BY col)", "CUMULATIVE_SUM()", "SUM() PARTITION BY"], answer: 1 },
    { id: 10, q: "SELF JOIN is useful for:", options: ["Duplicating table", "Hierarchical data (manager-employee)", "Backup joins", "Cross joins"], answer: 1 },
    { id: 11, q: "INTERSECT returns rows:", options: ["In first set only", "In both sets", "In second only", "In neither"], answer: 1 },
    { id: 12, q: "EXCEPT returns rows:", options: ["In both sets", "In first but not second", "In second but not first", "All unique rows"], answer: 1 },
    { id: 13, q: "PARTITION BY in window function:", options: ["Filters data", "Divides rows for window calculation", "Same as GROUP BY", "Sorts data"], answer: 1 },
    { id: 14, q: "Scalar subquery returns:", options: ["Multiple rows", "Exactly one value", "A table", "NULL always"], answer: 1 },
    { id: 15, q: "NATURAL JOIN joins on:", options: ["User-specified columns", "All columns with same name", "Primary keys only", "First column"], answer: 1 },
    { id: 16, q: "INDEX improves:", options: ["INSERT speed", "SELECT speed (usually)", "DELETE accuracy", "Table structure"], answer: 1 },
    { id: 17, q: "VIEW is:", options: ["Stored result", "Virtual table based on query", "Same as materialized view", "Backup of table"], answer: 1 },
    { id: 18, q: "NTILE(4) divides rows into:", options: ["4 equal groups", "Top 4", "4 random groups", "First 4 rows"], answer: 0 },
    { id: 19, q: "Find employees with no orders using LEFT JOIN:", options: ["WHERE order_id = 0", "WHERE order_id IS NULL after LEFT JOIN", "INNER JOIN works", "NOT EXISTS on LEFT JOIN"], answer: 1 },
    { id: 20, q: "MERGE (UPSERT) does:", options: ["Insert only", "Update only", "Insert if missing, update if exists", "Delete and insert"], answer: 2 },
  ]
};
export const SQL_MOCK_3 = {
  id: "sql-mock3", label: "SQL Mock Test 3",
  company: "Google / Amazon Advanced SQL", duration: 35, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "Median using SQL: best approach?", options: ["AVG()", "PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY col)", "MIDDLE()", "NTH_VALUE"], answer: 1 },
    { id: 2, q: "Pivot table in SQL uses:", options: ["TRANSPOSE", "Conditional aggregation MAX(CASE WHEN...)", "PIVOT keyword (standard)", "B and C where available"], answer: 3 },
    { id: 3, q: "Recursive CTE requires:", options: ["Anchor + recursive + UNION ALL", "Anchor only", "Recursive only", "Stored procedure"], answer: 0 },
    { id: 4, q: "LAST_VALUE default frame issue: fix with:", options: ["ORDER BY only", "ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING", "PARTITION BY only", "No fix needed"], answer: 1 },
    { id: 5, q: "LATERAL join allows subquery to reference:", options: ["Nothing outside", "Columns from preceding FROM items", "Only CTE columns", "Constants only"], answer: 1 },
    { id: 6, q: "ROLLUP generates:", options: ["All combinations", "Hierarchical subtotals + grand total", "Only grand total", "Same as CUBE"], answer: 1 },
    { id: 7, q: "JSONB vs JSON in PostgreSQL: JSONB is:", options: ["Same as JSON", "Binary, indexed, faster queries", "Slower", "Less storage"], answer: 1 },
    { id: 8, q: "Row-level security in PostgreSQL:", options: ["Only via views", "ALTER TABLE ENABLE ROW LEVEL SECURITY + policies", "Not supported", "Only stored procs"], answer: 1 },
    { id: 9, q: "String aggregation in MySQL:", options: ["STRING_AGG()", "GROUP_CONCAT()", "CONCAT_GROUP()", "AGG_STRING()"], answer: 1 },
    { id: 10, q: "Gaps and islands: detect gaps in sequence uses:", options: ["GROUP BY only", "ROW_NUMBER() - dense_row difference to find groups", "LEAD/LAG only", "Subquery only"], answer: 1 },
    { id: 11, q: "Slow query optimization: first step?", options: ["Add index immediately", "EXPLAIN/EXPLAIN ANALYZE to see execution plan", "Rewrite query", "Upgrade server"], answer: 1 },
    { id: 12, q: "GROUPING SETS (dept), (location) generates:", options: ["One result", "Two separate GROUP BY results in one query", "ROLLUP result", "CUBE result"], answer: 1 },
    { id: 13, q: "Partial index useful for:", options: ["All queries", "Queries with specific WHERE condition", "Primary keys", "Foreign keys only"], answer: 1 },
    { id: 14, q: "Function-based index helps when:", options: ["Column has NULL", "Query uses expression like UPPER(col)", "Foreign key query", "Join query"], answer: 1 },
    { id: 15, q: "SCD Type 2 adds:", options: ["New column", "New row with valid_from/valid_to dates", "Overwrites old", "Deletes old"], answer: 1 },
    { id: 16, q: "NOT IN with NULL in subquery returns:", options: ["All rows", "No rows (NULL comparison returns UNKNOWN)", "Only NULLs", "Depends on DB"], answer: 1 },
    { id: 17, q: "FIRST_VALUE(col) OVER (PARTITION BY dept ORDER BY salary DESC) gives:", options: ["Minimum salary per dept", "Maximum salary per dept", "First salary in natural order", "Average"], answer: 1 },
    { id: 18, q: "Horizontal partitioning splits:", options: ["Columns", "Rows based on partition key", "Indexes", "Queries"], answer: 1 },
    { id: 19, q: "Materialized view differs from regular view:", options: ["No difference", "Stores result on disk; regular view is virtual query", "Regular view is faster", "Both store data"], answer: 1 },
    { id: 20, q: "EXPLAIN shows 'Seq Scan' when:", options: ["Index always used", "Full table scan (no index or low selectivity)", "Error in query", "Small table always"], answer: 1 },
  ]
};
export const ALL_SQL_MOCK_TESTS = [SQL_MOCK_1, SQL_MOCK_2, SQL_MOCK_3];
export const SQL_CURRICULUM = [SQL_BASICS_TOPIC, SQL_JOINS_TOPIC];