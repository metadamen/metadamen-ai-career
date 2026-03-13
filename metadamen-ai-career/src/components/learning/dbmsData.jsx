// ─── DBMS Curriculum Data ─────────────────────────────────────────────────────

export const DBMS_INTRO_TOPIC = {
  id: "dbms-intro",
  name: "DBMS Fundamentals & ER Model",
  lessons: ["What is DBMS", "ER Diagram", "Keys & Constraints", "Relational Model"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – DBMS Fundamentals",
      body: `🔹 DBMS = Software that manages databases (create, read, update, delete).

📌 DBMS vs File System:
• Data redundancy: DBMS minimizes, files have lots
• Data integrity: DBMS enforces constraints
• Concurrency: DBMS handles multiple users
• Security: DBMS has access control
• Recovery: DBMS has transaction management

📌 Database Levels (3-tier architecture):
• External (View) level: user's view of data
• Conceptual level: overall logical structure (DBA's view)
• Internal (Physical) level: how data stored on disk

📌 Key Terminology:
• Entity: real-world object (Student, Course)
• Attribute: property of entity (name, age)
• Tuple: a row in a table
• Relation: a table
• Schema: structure/definition of a relation
• Instance: actual data in a relation at a point in time

📌 Keys:
• Super Key: any set of attributes that uniquely identifies a tuple
• Candidate Key: minimal super key (no redundant attributes)
• Primary Key: chosen candidate key (not NULL, unique)
• Foreign Key: references primary key of another table
• Composite Key: primary key with multiple attributes
• Alternate Key: candidate key not chosen as primary key

🧠 Tip: Every primary key is a candidate key, but not vice versa!`,
    },
    {
      title: "📘 Lesson 2 – ER Model & Relational Mapping",
      body: `📌 ER Diagram Components:
• Rectangle: Entity
• Ellipse: Attribute
  Double ellipse = Multi-valued attribute
  Dashed ellipse = Derived attribute
• Diamond: Relationship
• Double rectangle: Weak entity (depends on strong entity)
• Double diamond: Identifying relationship for weak entity

📌 Cardinality:
• 1:1 (One-to-One): Person → Passport
• 1:N (One-to-Many): Department → Employees
• M:N (Many-to-Many): Student ↔ Course

📌 Participation Constraints:
• Total participation (double line): every entity must participate
• Partial participation (single line): optional

📌 ER to Relational Mapping Rules:
1. Strong entity → table with all attributes
2. Weak entity → table with FK to identifying entity
3. 1:1 relationship → add FK in either table (prefer total participation side)
4. 1:N relationship → add FK in the N-side table
5. M:N relationship → new table with both PKs as composite FK
6. Multi-valued attribute → new table

📌 Relational Integrity Constraints:
• Domain constraint: attribute values must be in domain
• Key constraint: PK must be unique and not NULL
• Entity integrity: no NULL in primary key
• Referential integrity: FK must reference existing PK or be NULL

🧠 Cheat: M:N always creates new table | 1:N FK goes on the N-side`,
    },
  ],
  questions: [
    { q: "Which key uniquely identifies a tuple and cannot be NULL?", options: ["Foreign Key", "Candidate Key", "Primary Key", "Super Key"], answer: 2 },
    { q: "A weak entity:", options: ["Has its own primary key", "Depends on a strong entity for identification", "Has no attributes", "Is a derived entity"], answer: 1 },
    { q: "M:N relationship in ER model results in:", options: ["FK in one table", "FK in both tables", "A new table with both PKs", "No change"], answer: 2 },
    { q: "Double ellipse in ER diagram represents:", options: ["Primary key attribute", "Derived attribute", "Multi-valued attribute", "Composite attribute"], answer: 2 },
    { q: "Referential integrity constraint ensures:", options: ["Unique primary keys", "Foreign key references valid primary key", "No NULL in any column", "Sorted data"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (DBMS Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Candidate key is:", options: ["Any set of attributes uniquely identifying tuple", "Minimal super key", "Always primary key", "Same as foreign key"], answer: 1 },
        { q: "In 1:N relationship, foreign key is placed:", options: ["In the 1-side table", "In the N-side table", "In a new table", "In both tables"], answer: 1 },
        { q: "Which is a derived attribute example?", options: ["Name", "Age (from DOB)", "Phone number", "Employee ID"], answer: 1 },
        { q: "Entity integrity constraint states:", options: ["All attributes must have values", "Primary key cannot be NULL", "Foreign keys must reference existing keys", "Tuples must be unique"], answer: 1 },
        { q: "Schema refers to:", options: ["Actual data in database", "Structure/definition of database", "A single row", "A query result"], answer: 1 },
        { q: "Which is NOT a characteristic of DBMS over file systems?", options: ["Reduced redundancy", "Better concurrency", "Always faster than files", "Better security"], answer: 2 },
        { q: "Composite attribute can be:", options: ["Multi-valued only", "Divided into sub-attributes (e.g. Name → First, Last)", "Derived only", "Primary key only"], answer: 1 },
        { q: "Total participation in ER diagram is shown by:", options: ["Single line", "Double line", "Dashed line", "Arrow"], answer: 1 },
        { q: "Alternate key is:", options: ["Candidate key chosen as PK", "Candidate key NOT chosen as PK", "Foreign key", "Super key"], answer: 1 },
        { q: "Three-tier architecture external level is:", options: ["Physical storage", "Logical overall schema", "User view/application view", "OS level"], answer: 2 },
        { q: "Weak entity's primary key includes:", options: ["Only its own attributes", "Discriminator + PK of identifying entity", "Only foreign key", "No primary key"], answer: 1 },
        { q: "Relationship with 1:1 cardinality: FK placed:", options: ["Always in first table", "Prefer side with total participation", "New table always", "Neither table"], answer: 1 },
        { q: "Instance of a database is:", options: ["Schema definition", "Actual data at a point in time", "ER diagram", "SQL query"], answer: 1 },
        { q: "Which key can have NULL values?", options: ["Primary key", "Foreign key (if optional relationship)", "Candidate key", "Super key"], answer: 1 },
        { q: "How many candidate keys can a relation have?", options: ["Exactly one", "At most one", "One or more", "Exactly two"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced DBMS Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "EER (Enhanced ER) model adds which concepts?", options: ["Only cardinality", "Specialization, generalization, aggregation", "Indexing", "Transactions"], answer: 1 },
        { q: "Specialization in EER creates:", options: ["One entity from many", "Sub-entities from supertype (top-down)", "New relationships", "Derived attributes"], answer: 1 },
        { q: "Aggregation in ER model is used when:", options: ["Entity has no attributes", "Relationship participates in another relationship", "Weak entity exists", "M:N cardinality"], answer: 1 },
        { q: "Disjoint constraint in specialization means:", options: ["Subclasses can overlap", "Entity belongs to at most one subclass", "All subtypes required", "No hierarchy"], answer: 1 },
        { q: "Completeness constraint 'total' in specialization means:", options: ["Optional subclass membership", "Every supertype entity must belong to a subclass", "All attributes filled", "All tuples unique"], answer: 1 },
        { q: "Object-Relational mapping (ORM) tools like Hibernate map:", options: ["SQL to NoSQL", "Java objects to relational tables", "Relational to XML", "Files to databases"], answer: 1 },
        { q: "Recursive relationship in ER is:", options: ["Entity with no attributes", "Relationship where entity relates to itself", "M:N only", "Weak entity"], answer: 1 },
        { q: "UML class diagram vs ER diagram: UML shows:", options: ["Same as ER", "Methods/behavior + attributes, ER shows only data", "Only cardinality", "Physical storage"], answer: 1 },
        { q: "Data warehouse uses which schema?", options: ["ER schema", "Star schema or Snowflake schema", "Network schema", "Hierarchical schema"], answer: 1 },
        { q: "OLTP vs OLAP: OLAP is optimized for:", options: ["Frequent small transactions", "Complex analytical queries on large data", "Real-time updates", "Concurrent writes"], answer: 1 },
      ]
    }
  ]
};

export const DBMS_NORMAL_TOPIC = {
  id: "dbms-normalization",
  name: "Normalization (1NF to BCNF)",
  lessons: ["Functional Dependencies", "1NF & 2NF", "3NF & BCNF", "Decomposition"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Functional Dependencies & 1NF/2NF",
      body: `📌 Functional Dependency (FD): X → Y means X determines Y
• If two tuples have same X values, they have same Y values
• X = determinant, Y = dependent

📌 Types of FD:
• Trivial: Y ⊆ X (e.g., {A,B} → A)
• Non-trivial: Y ⊄ X
• Fully functional: X → Y but no proper subset of X determines Y
• Partial: Proper subset of X determines Y
• Transitive: X → Y → Z (X → Z transitively)

📌 Armstrong's Axioms:
1. Reflexivity: if Y ⊆ X, then X → Y
2. Augmentation: X → Y, then XZ → YZ
3. Transitivity: X → Y and Y → Z, then X → Z
Derived: Union, Decomposition, Pseudo-transitivity

📌 1NF (First Normal Form):
• All attributes are atomic (no multi-valued, no nested)
• Each column has a single value
• Each row is unique (has a primary key)
Violation example: Phone = "9876543210, 9123456789" → split into separate rows

📌 2NF (Second Normal Form):
• Must be in 1NF
• No partial dependency: every non-key attribute must be FULLY functionally dependent on the ENTIRE primary key
• Only matters when composite PK!
Violation: (StudentID, CourseID) → CourseName
  CourseName depends only on CourseID (partial) → move to Course table

🧠 Tip: 2NF only applies to tables with composite primary keys!`,
    },
    {
      title: "📘 Lesson 2 – 3NF, BCNF & Decomposition",
      body: `📌 3NF (Third Normal Form):
• Must be in 2NF
• No transitive dependency: non-key attribute should not depend on another non-key attribute
Violation: StudentID → ZipCode → City
  City depends on ZipCode (transitive) → move ZipCode→City to separate table
• 3NF Test: For every FD X → Y, either:
  (a) X is a superkey, OR
  (b) Y is a prime attribute (part of candidate key)

📌 BCNF (Boyce-Codd Normal Form):
• Stricter than 3NF
• For every FD X → Y: X must be a superkey
• Removes anomalies that 3NF may still have
• BCNF ⊂ 3NF: Every BCNF relation is in 3NF, but not vice versa

📌 When 3NF ≠ BCNF:
Example: (StudentID, Course) → Teacher, Teacher → Course
  Teacher is not a superkey → violates BCNF
  But Teacher is part of candidate key → satisfies 3NF

📌 Anomalies (solved by normalization):
• Insertion anomaly: can't insert without unnecessary data
• Deletion anomaly: deleting data loses other information
• Update anomaly: updating one place doesn't update all copies

📌 Decomposition Properties:
• Lossless join: original relation recoverable from decomposed tables
• Dependency preserving: all FDs are still checkable in decomposed tables
• BCNF guarantees lossless, but may not preserve all FDs
• 3NF guarantees both lossless AND dependency preserving

📌 Normalization Summary:
1NF → atomic values
2NF → no partial dependency (full dependency on PK)
3NF → no transitive dependency
BCNF → every determinant is a superkey

🧠 Cheat: BCNF stricter than 3NF | 3NF preserves dependencies | BCNF may not`,
    },
  ],
  questions: [
    { q: "2NF removes which type of dependency?", options: ["Transitive", "Partial", "Trivial", "Recursive"], answer: 1 },
    { q: "3NF removes which type of dependency?", options: ["Partial", "Transitive", "Multi-valued", "Trivial"], answer: 1 },
    { q: "BCNF requires every determinant to be:", options: ["A prime attribute", "A candidate key", "A superkey", "Non-null"], answer: 2 },
    { q: "1NF requires all attributes to be:", options: ["Unique", "Atomic (no multi-valued)", "Sorted", "Non-null"], answer: 1 },
    { q: "Update anomaly occurs when:", options: ["New data cannot be inserted", "Deleting data removes other info", "Updating in one place doesn't update all copies", "Query fails"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Normalization Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Partial dependency exists only when:", options: ["Table has single PK", "Table has composite PK", "Table has no PK", "FD has many attributes"], answer: 1 },
        { q: "Table with StudentID→Name, StudentID→Dept, Dept→DeptHead violates:", options: ["1NF", "2NF", "3NF", "BCNF"], answer: 2 },
        { q: "Armstrong's transitivity axiom: X→Y and Y→Z implies:", options: ["X→Z", "Z→X", "Y→X", "X→Y→Z only"], answer: 0 },
        { q: "Closure of attribute set {A} under FDs A→B, B→C is:", options: ["{A}", "{A,B}", "{A,B,C}", "{B,C}"], answer: 2 },
        { q: "BCNF is a stricter form of:", options: ["1NF", "2NF", "3NF", "4NF"], answer: 2 },
        { q: "Lossless decomposition means:", options: ["No data lost when querying", "Original table can be reconstructed by joining decomposed tables", "All FDs preserved", "No redundancy"], answer: 1 },
        { q: "4NF removes:", options: ["Transitive dependencies", "Multi-valued dependencies", "Join dependencies", "Partial dependencies"], answer: 1 },
        { q: "A table is in 3NF if for every FD X→Y, X is superkey OR:", options: ["Y is superkey", "Y is a prime attribute", "X is prime attribute", "Y ⊂ X"], answer: 1 },
        { q: "Denormalization is done to:", options: ["Improve data integrity", "Improve query performance by reducing joins", "Remove all anomalies", "Add more constraints"], answer: 1 },
        { q: "Canonical cover of FDs removes:", options: ["All FDs", "Redundant attributes and FDs", "Only transitive FDs", "All trivial FDs"], answer: 1 },
        { q: "Table R(A,B,C,D) with FD: AB→C, C→D. Is it in BCNF?", options: ["Yes", "No, C→D violates BCNF (C not superkey)", "Depends on data", "Partially"], answer: 1 },
        { q: "Finding minimal key (candidate key) uses:", options: ["Sorting attributes", "Computing attribute closure", "Counting FDs", "Normalization first"], answer: 1 },
        { q: "Which normal form deals with multi-valued attributes?", options: ["2NF", "3NF", "BCNF", "4NF"], answer: 3 },
        { q: "Dependency preserving decomposition ensures:", options: ["Original table recoverable", "All original FDs can be checked without joins", "No redundancy", "BCNF always"], answer: 1 },
        { q: "Table: EmpID → Dept, Dept → DeptHead. EmpID→DeptHead is:", options: ["Direct FD", "Partial dependency", "Transitive dependency", "Trivial FD"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced Normalization)",
      difficulty: "Hard",
      questions: [
        { q: "5NF (Project-Join NF) deals with:", options: ["Multi-valued deps", "Join dependencies that cannot be eliminated without lossless joins", "Transitive deps", "Partial deps"], answer: 1 },
        { q: "Domain-Key Normal Form (DKNF) is:", options: ["Weaker than BCNF", "Ultimate normal form: only domain and key constraints", "Same as 5NF", "Same as 3NF"], answer: 1 },
        { q: "Attribute A is prime if:", options: ["A is PK only", "A appears in at least one candidate key", "A has no FD", "A is single-valued"], answer: 1 },
        { q: "For decomposition to be lossless, the common attribute must be:", options: ["Any attribute", "Superkey in at least one decomposed relation", "Foreign key in both", "Same data type"], answer: 1 },
        { q: "Extraneous attribute in FD X→Y means:", options: ["Extra row", "Attribute in X or Y that can be removed without changing closure", "NULL value", "Duplicate FD"], answer: 1 },
        { q: "Boyce-Codd and 3NF differ when:", options: ["Table has single candidate key", "Table has multiple overlapping candidate keys", "Table has no FDs", "Always different"], answer: 1 },
        { q: "Schema for a data warehouse fact table is typically in:", options: ["3NF", "BCNF", "Denormalized star schema", "1NF only"], answer: 2 },
        { q: "Functional dependency X→Y is preserved in decomposition if:", options: ["X and Y in same table after decomposition", "X and Y can be joined to verify FD", "X is PK", "Both A and B"], answer: 3 },
        { q: "Minimal basis (canonical cover) of FDs has:", options: ["All original FDs", "No redundant FDs, each RHS single attribute, no extraneous LHS attributes", "Only key FDs", "All transitive FDs"], answer: 1 },
        { q: "Universal relation has all attributes in one table. Problem?", options: ["Too few FDs", "Lots of redundancy and anomalies", "Too many keys", "No joins needed"], answer: 1 },
      ]
    }
  ]
};

export const DBMS_TRANSACTIONS_TOPIC = {
  id: "dbms-transactions",
  name: "Transactions, ACID & Concurrency",
  lessons: ["ACID Properties", "Transaction States", "Concurrency Problems", "Locking & Isolation Levels"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – ACID Properties & Transaction States",
      body: `📌 Transaction: Unit of work that must complete fully or not at all.

📌 ACID Properties:
A – Atomicity: all or nothing (commit or rollback)
C – Consistency: DB moves from one valid state to another
I – Isolation: transactions appear to execute serially
D – Durability: committed changes survive failures

📌 Transaction States:
Active → Partially Committed → Committed
                           ↓ (failure)
Active → Failed → Aborted (rolled back)

📌 Concurrency Problems:
1. Dirty Read: T2 reads data modified by T1, but T1 rolls back
2. Non-repeatable Read: T2 reads same data twice, T1 modifies between reads
3. Phantom Read: T2 re-executes query, T1 inserted/deleted rows in between
4. Lost Update: T1 and T2 both update same data, one update is lost

📌 Serializability:
• A schedule is serializable if equivalent to some serial schedule
• Conflict Serializability: check if operations on same data item conflict
• View Serializability: final state same as some serial schedule
• Conflict serializable → View serializable (but not vice versa)
• Check using Precedence Graph: if acyclic → conflict serializable

📌 Recoverable Schedule:
• If T2 reads data written by T1, T2 must commit only after T1 commits
• Cascadeless (avoids cascading rollback): T2 reads T1's data only after T1 commits

🧠 Tip: All conflict serializable schedules are view serializable, but not vice versa!`,
    },
    {
      title: "📘 Lesson 2 – Locking, Isolation & Recovery",
      body: `📌 Locking Protocols:
Shared Lock (S): read lock, multiple allowed
Exclusive Lock (X): write lock, only one allowed

        | Shared | Exclusive
Shared  |  ✅    |  ❌
Exclusive| ❌    |  ❌

📌 2PL (Two-Phase Locking):
Phase 1 (Growing): acquire locks, release nothing
Phase 2 (Shrinking): release locks, acquire nothing
→ Guarantees conflict serializability
→ Can cause deadlock!
Strict 2PL: release X-locks only at commit/abort → better for recoverability

📌 Deadlock in Transactions:
Detection: wait-for graph (cycle = deadlock)
Prevention: timestamps (wound-wait, wait-die)
Wound-Wait: older wounds (aborts) younger | Wait-Die: older waits, younger dies

📌 SQL Isolation Levels (less → more isolated):
Level             | Dirty Read | Non-repeatable | Phantom
READ UNCOMMITTED  |    ✅      |      ✅        |   ✅
READ COMMITTED    |    ❌      |      ✅        |   ✅
REPEATABLE READ   |    ❌      |      ❌        |   ✅
SERIALIZABLE      |    ❌      |      ❌        |   ❌

📌 Recovery: Write-Ahead Log (WAL)
• Log record written to disk BEFORE actual data change
• Undo log: restore to previous state (rollback)
• Redo log: replay committed changes after crash
• Checkpoint: reduce recovery time (flush dirty pages + log entry)

📌 MVCC (Multi-Version Concurrency Control):
• Keep multiple versions of data
• Readers don't block writers, writers don't block readers
• Used by: PostgreSQL, Oracle, MySQL InnoDB

🧠 Cheat:
Dirty read → READ COMMITTED fixes it
Non-repeatable read → REPEATABLE READ fixes it
Phantom read → SERIALIZABLE fixes it`,
    },
  ],
  questions: [
    { q: "ACID: 'D' stands for:", options: ["Data integrity", "Durability", "Dependency", "Deadlock-free"], answer: 1 },
    { q: "Dirty read is resolved by which isolation level?", options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"], answer: 1 },
    { q: "2PL guarantees:", options: ["No deadlock", "Conflict serializability", "Maximum concurrency", "Recoverability always"], answer: 1 },
    { q: "Phantom read occurs when:", options: ["T2 reads uncommitted data", "T2 sees different rows on re-execution due to T1's insert/delete", "Same data read twice differs", "Update is lost"], answer: 1 },
    { q: "WAL (Write-Ahead Logging) writes log:", options: ["After data change", "Before data change", "Simultaneously", "Only on commit"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 12 Questions (Transaction Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Conflict serializable schedule: precedence graph must be:", options: ["Cyclic", "Acyclic", "Complete", "Bipartite"], answer: 1 },
        { q: "Strict 2PL releases exclusive locks:", options: ["Immediately after use", "Only at commit or abort", "During shrinking phase", "Anytime after growing phase"], answer: 1 },
        { q: "MVCC prevents:", options: ["Deadlocks completely", "Read-write conflicts without locking", "All anomalies", "Phantom reads always"], answer: 1 },
        { q: "Cascading rollback is prevented by:", options: ["2PL", "Cascadeless schedules (read after commit)", "Strict 2PL", "SERIALIZABLE isolation"], answer: 1 },
        { q: "Which isolation level allows dirty reads?", options: ["READ COMMITTED", "REPEATABLE READ", "READ UNCOMMITTED", "SERIALIZABLE"], answer: 2 },
        { q: "Lost update problem: both T1 and T2 read X=10, T1 writes X=15, T2 writes X=20. Final value?", options: ["25", "15", "20 (T1's update lost)", "10"], answer: 2 },
        { q: "Checkpoint in recovery reduces:", options: ["Deadlocks", "Time to redo/undo on recovery", "Concurrency", "Lock conflicts"], answer: 1 },
        { q: "Wound-Wait deadlock prevention: if T1 older than T2 and T1 requests T2's resource:", options: ["T1 waits", "T1 wounds (aborts) T2", "T2 waits", "Both abort"], answer: 1 },
        { q: "A schedule is recoverable if:", options: ["All transactions commit", "T2 commits before T1 if T2 reads T1's data", "No dirty reads", "2PL is used"], answer: 1 },
        { q: "View serializable but NOT conflict serializable: possible?", options: ["Never", "Yes, if blind writes exist", "Only with MVCC", "Only in distributed DB"], answer: 1 },
        { q: "Shared lock compatibility: two transactions can hold shared lock simultaneously?", options: ["No", "Yes", "Only on different tables", "Only with 2PL"], answer: 1 },
        { q: "PostgreSQL default isolation level?", options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced Transaction Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Snapshot isolation prevents dirty reads and non-repeatable reads but allows:", options: ["Phantom reads and write skew", "Nothing extra", "Lost updates", "Deadlocks"], answer: 0 },
        { q: "Write skew anomaly in snapshot isolation: T1 reads X,Y; T2 reads X,Y; T1 writes X; T2 writes Y. Result?", options: ["Consistent", "Constraint that both X and Y satisfy may be violated", "Deadlock", "Lost update"], answer: 1 },
        { q: "Optimistic concurrency control validates at:", options: ["Read time", "Commit time", "Lock acquisition", "Write time"], answer: 1 },
        { q: "Distributed transaction uses which protocol for atomicity?", options: ["WAL only", "Two-Phase Commit (2PC)", "Paxos only", "Raft only"], answer: 1 },
        { q: "Two-Phase Commit coordinator in phase 1 sends:", options: ["Commit message", "Prepare/vote request to all participants", "Abort to all", "Log entry"], answer: 1 },
        { q: "CAP theorem: in distributed systems, you can guarantee at most:", options: ["All 3: Consistency, Availability, Partition tolerance", "2 of 3", "Only 1", "All or none"], answer: 1 },
        { q: "BASE properties (alternative to ACID for NoSQL) stands for:", options: ["Basic, Atomic, Scalable, Efficient", "Basically Available, Soft state, Eventually consistent", "Balanced, Assured, Secure, Encrypted", "None of above"], answer: 1 },
        { q: "Long-running transactions use which mechanism to allow intermediate checkpoints?", options: ["Nested transactions", "Sagas (sequence of local transactions with compensating txns)", "2PL only", "MVCC"], answer: 1 },
        { q: "ARIES recovery algorithm uses:", options: ["Simple undo log", "Analysis, Redo, Undo phases with WAL", "No logging", "Only redo log"], answer: 1 },
        { q: "Timestamp ordering protocol assigns each transaction a timestamp. Older transaction has:", options: ["Lower timestamp", "Higher timestamp", "Same timestamp", "Random timestamp"], answer: 0 },
      ]
    }
  ]
};

export const DBMS_INDEXING_TOPIC = {
  id: "dbms-indexing",
  name: "Indexing, B-Trees & Query Optimization",
  lessons: ["Types of Indexes", "B-Tree & B+ Tree", "Hashing in DBMS", "Query Processing"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Indexing & B/B+ Trees",
      body: `📌 Index: Data structure that speeds up data retrieval.

📌 Types of Indexes:
• Primary Index: on ordered file by primary key
  Dense: index entry for every search key value
  Sparse: index entry for some records (one per block)
• Clustering Index: on ordered non-key attribute
• Secondary Index: on unordered field (always dense)

📌 B-Tree vs B+ Tree:
B-Tree:
  • All keys in internal + leaf nodes
  • Data pointer at every key
  • Search may stop at internal node

B+ Tree (PREFERRED in DBMS):
  • Keys in internal nodes for routing only
  • ALL data at leaf nodes
  • Leaf nodes linked (sequential access!)
  • Better for range queries (traverse linked list)
  • Used in: MySQL InnoDB, PostgreSQL, Oracle

📌 B+ Tree Properties (order m):
  • Each internal node: ⌈m/2⌉ to m children
  • Root: 2 to m children (if not leaf)
  • All leaves at same level
  • Leaf holds keys + record pointers

📌 Index in SQL:
  CREATE INDEX idx_name ON table(column);
  CREATE UNIQUE INDEX idx_name ON table(column);
  DROP INDEX idx_name;

📌 Composite Index: CREATE INDEX ON orders(customer_id, order_date)
  Useful for queries filtering on leftmost columns

🧠 Tip: B+ tree better than B-tree for DB because all data at leaves + linked for range queries!`,
    },
    {
      title: "📘 Lesson 2 – Hashing & Query Optimization",
      body: `📌 Hashing in DBMS:
Static Hashing: fixed number of buckets
  h(key) = key mod n → bucket
  Overflow: chaining or open addressing
  Problem: fixed size → buckets fill up or too sparse

Dynamic Hashing (Extendible Hashing):
  Grows/shrinks as records inserted/deleted
  Global depth + Local depth for each bucket

📌 Query Processing Steps:
1. Parse & translate SQL → Relational Algebra
2. Optimize: generate multiple query plans, pick cheapest
3. Evaluate: execute chosen plan

📌 Relational Algebra Operations:
• σ (Select): filter rows (like WHERE)
• π (Project): select columns (like SELECT)
• ⋈ (Natural Join): join tables
• ⋈θ (Theta Join): join with condition
• × (Cartesian Product): all combinations
• ∪ ∩ − (Set operations)
• γ (Aggregate): group by + aggregation

📌 Join Algorithms:
Nested Loop Join: O(n×m) — simple, slow
Block Nested Loop: better for large tables (use buffer pages)
Sort-Merge Join: sort both on join key, merge → O(n log n)
Hash Join: hash both on join key, probe → O(n+m) avg

📌 Query Optimization:
• Push selections down (filter early = less data)
• Combine projections
• Choose best join order (join smallest tables first)
• Use indexes when selectivity is high
• Statistics (histograms) guide optimizer

📌 Cost estimation uses:
  |σp(R)| ≈ |R| / V(A,R)  where V = distinct values

🧠 Cheat: B+ tree for range queries | Hash index for equality only`,
    },
  ],
  questions: [
    { q: "B+ tree differs from B-tree in that B+ tree:", options: ["Stores all data at internal nodes", "Stores all data at leaf nodes with linked list", "Has fewer levels", "Doesn't allow duplicates"], answer: 1 },
    { q: "Dense index has:", options: ["One entry per block", "One entry per record", "One entry per page", "No entries for NULL"], answer: 1 },
    { q: "Which join algorithm is best for equality joins on large tables in memory?", options: ["Nested loop", "Sort-merge", "Hash join", "Block nested loop"], answer: 2 },
    { q: "Relational algebra σ (sigma) performs:", options: ["Column selection", "Row selection (filter)", "Joining tables", "Grouping"], answer: 1 },
    { q: "Query optimizer selects plan based on:", options: ["Query length", "Estimated cost (I/O + CPU)", "Number of tables", "SQL syntax"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 10 Questions (Indexing Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Secondary index is always:", options: ["Sparse", "Dense (one entry per record)", "Clustered", "On primary key only"], answer: 1 },
        { q: "B+ tree leaf nodes are connected by:", options: ["Parent pointers", "Linked list", "Hash pointers", "Not connected"], answer: 1 },
        { q: "Hash index is best for:", options: ["Range queries", "Equality queries only", "Partial match", "Sorted output"], answer: 1 },
        { q: "Composite index (A, B): which query benefits most?", options: ["WHERE B=5", "WHERE A=3 AND B=5", "WHERE B=5 AND A=3 (same as above)", "B and C benefit equally"], answer: 3 },
        { q: "Query: SELECT * FROM emp WHERE salary BETWEEN 50000 AND 80000. Best index?", options: ["Hash on salary", "B+ tree on salary (range query)", "No index needed", "Bitmap index"], answer: 1 },
        { q: "Sort-Merge Join requires:", options: ["Both tables hashed", "Both relations sorted on join attribute", "Index on one table", "Small tables only"], answer: 1 },
        { q: "Clustered index means:", options: ["Multiple columns indexed", "Physical order of data matches index order", "Index stored in separate file", "Unique values only"], answer: 1 },
        { q: "Which reduces I/O cost most: pushing σ (selection) as early as possible?", options: ["No, makes it slower", "Yes, reduces intermediate result size", "Only for joins", "Only for aggregations"], answer: 1 },
        { q: "Extendible hashing grows when:", options: ["New database created", "Bucket overflows and needs split", "Query runs", "Index built"], answer: 1 },
        { q: "B-tree order m: minimum keys in internal node (not root)?", options: ["m-1", "⌈m/2⌉ - 1", "m/2", "1"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced DB Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "LSM tree (Log-Structured Merge) is used in:", options: ["Traditional SQL", "NoSQL (Cassandra, RocksDB) for write-heavy workloads", "B+ tree replacement in Oracle", "Temp tables"], answer: 1 },
        { q: "Covering index means:", options: ["Indexes all columns", "Query answered entirely from index without table access", "Clustered index", "Multi-column index"], answer: 1 },
        { q: "Index selectivity: high selectivity means:", options: ["Many duplicate values, bad for index", "Few duplicates, good for index (narrow result)", "Same as cardinality", "Always use full scan"], answer: 1 },
        { q: "PostgreSQL EXPLAIN ANALYZE shows:", options: ["SQL syntax errors", "Query execution plan with actual vs estimated rows", "Index definitions", "Schema"], answer: 1 },
        { q: "Bitmap index is best for:", options: ["High cardinality columns", "Low cardinality columns (gender, status)", "Primary keys", "All queries"], answer: 1 },
        { q: "Partial index in PostgreSQL:", options: ["Indexes only part of each row", "Indexes only rows matching a condition", "Multi-column index", "Covering index"], answer: 1 },
        { q: "Query plan: Index Scan vs Sequential Scan. Sequential scan preferred when:", options: ["Selectivity is very high", "Large fraction of table accessed (low selectivity)", "Table is small", "B and C both"], answer: 3 },
        { q: "Cardinality in query optimization refers to:", options: ["Number of columns", "Estimated number of rows in result", "Number of indexes", "Join count"], answer: 1 },
        { q: "Volcano/Iterator model in query execution:", options: ["Processes all data then passes", "Each operator pulls records from child (pull model / get_next())", "Parallel only", "Push model"], answer: 1 },
        { q: "Materialized views precompute:", options: ["Query syntax", "Query result stored on disk for fast access", "Indexes only", "Temporary data"], answer: 1 },
      ]
    }
  ]
};

export const DBMS_MOCK_1 = {
  id: "dbms-mock1", label: "DBMS Mock Test 1",
  company: "TCS / Infosys / Wipro Pattern", duration: 25, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "Primary key cannot be:", options: ["Unique", "NULL", "Composite", "Integer"], answer: 1 },
    { id: 2, q: "1NF requires:", options: ["No partial dependency", "Atomic values in each column", "No transitive dependency", "Every determinant is superkey"], answer: 1 },
    { id: 3, q: "ACID 'A' stands for:", options: ["Authorization", "Atomicity", "Availability", "Abstraction"], answer: 1 },
    { id: 4, q: "Foreign key references:", options: ["Any column", "Primary key of another table", "Unique key only", "Any unique attribute"], answer: 1 },
    { id: 5, q: "Which removes transitive dependency?", options: ["1NF", "2NF", "3NF", "BCNF"], answer: 2 },
    { id: 6, q: "B+ tree stores all data at:", options: ["Root", "Internal nodes", "Leaf nodes", "All nodes"], answer: 2 },
    { id: 7, q: "Dirty read is prevented by:", options: ["READ UNCOMMITTED", "READ COMMITTED", "No isolation needed", "Serializable only"], answer: 1 },
    { id: 8, q: "2PL guarantees:", options: ["No deadlock", "Conflict serializability", "Maximum concurrency", "No starvation"], answer: 1 },
    { id: 9, q: "M:N relationship creates:", options: ["FK in one table", "FK in both", "New junction table", "Composite PK"], answer: 2 },
    { id: 10, q: "WAL stands for:", options: ["Write After Log", "Write-Ahead Log", "Write All Later", "Wait and Log"], answer: 1 },
    { id: 11, q: "Phantom read is solved by:", options: ["READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE", "Both B and C"], answer: 2 },
    { id: 12, q: "Candidate key is:", options: ["Any super key", "Minimal super key", "Primary key always", "Foreign key"], answer: 1 },
    { id: 13, q: "ER diagram: diamond shape represents:", options: ["Entity", "Attribute", "Relationship", "Key attribute"], answer: 2 },
    { id: 14, q: "Weak entity:", options: ["Has no attributes", "Depends on strong entity", "Has multiple PKs", "Has no relationships"], answer: 1 },
    { id: 15, q: "Shared lock allows:", options: ["Only one reader", "Multiple readers", "Write + read", "Exclusive access"], answer: 1 },
    { id: 16, q: "Normalization reduces:", options: ["Query speed", "Data redundancy and anomalies", "Number of tables", "Attributes"], answer: 1 },
    { id: 17, q: "BCNF: every determinant must be:", options: ["Prime attribute", "Superkey", "Candidate key", "Foreign key"], answer: 1 },
    { id: 18, q: "Hash join is best for:", options: ["Range queries", "Equality joins", "Sorted output", "Small tables only"], answer: 1 },
    { id: 19, q: "σ (sigma) in relational algebra is:", options: ["Projection", "Selection (filter rows)", "Join", "Cartesian product"], answer: 1 },
    { id: 20, q: "Referential integrity means:", options: ["No NULL in PK", "FK references valid PK", "All rows unique", "Atomic values"], answer: 1 },
  ]
};
export const DBMS_MOCK_2 = {
  id: "dbms-mock2", label: "DBMS Mock Test 2",
  company: "Accenture / Cognizant Pattern", duration: 30, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "2NF is violated when:", options: ["Multi-valued attribute exists", "Non-key attribute depends on part of composite PK", "Transitive dependency exists", "No PK defined"], answer: 1 },
    { id: 2, q: "MVCC keeps:", options: ["One copy of data", "Multiple versions for concurrent access", "Logs only", "Snapshots on disk only"], answer: 1 },
    { id: 3, q: "Checkpoint reduces:", options: ["Deadlocks", "Recovery time", "Concurrency", "Redundancy"], answer: 1 },
    { id: 4, q: "Dense vs sparse index: sparse has:", options: ["Entry per record", "Entry per block/page", "No entries", "More entries than dense"], answer: 1 },
    { id: 5, q: "Conflict serializable requires precedence graph to be:", options: ["Cyclic", "Acyclic", "Complete", "Balanced"], answer: 1 },
    { id: 6, q: "4NF deals with:", options: ["Partial deps", "Transitive deps", "Multi-valued deps", "Join deps"], answer: 2 },
    { id: 7, q: "Deadlock in transactions detected by:", options: ["Timeout only", "Wait-for graph (cycle detection)", "2PL", "Timestamps"], answer: 1 },
    { id: 8, q: "Aggregation in ER allows:", options: ["Multi-valued attrs", "Relationship to participate in another relationship", "Specialization", "Generalization"], answer: 1 },
    { id: 9, q: "OLAP is optimized for:", options: ["Fast inserts", "Complex analytical queries", "Real-time updates", "Simple lookups"], answer: 1 },
    { id: 10, q: "Sort-merge join requires:", options: ["Hash tables", "Both relations sorted on join attribute", "Nested loops", "Indexes"], answer: 1 },
    { id: 11, q: "Lost update problem is solved by:", options: ["Transactions", "Exclusive locks on updates", "READ COMMITTED", "Checkpoints"], answer: 1 },
    { id: 12, q: "Cascading rollback is prevented by:", options: ["2PL", "Cascadeless schedules", "BCNF", "SERIALIZABLE only"], answer: 1 },
    { id: 13, q: "Clustered index: physical order matches:", options: ["Any column order", "Index order", "Insertion order", "Primary key always"], answer: 1 },
    { id: 14, q: "Specialization creates:", options: ["One entity from many", "Sub-entities from supertype", "New attributes", "New relationships"], answer: 1 },
    { id: 15, q: "BCNF stricter than 3NF because:", options: ["More normal forms", "Doesn't allow partial key as determinant", "Allows more FDs", "Has fewer conditions"], answer: 1 },
    { id: 16, q: "Snapshot isolation is vulnerable to:", options: ["Dirty reads", "Write skew anomaly", "Phantom reads", "Non-repeatable reads"], answer: 1 },
    { id: 17, q: "Star schema (data warehouse) has:", options: ["Many normalized tables", "One fact table + dimension tables", "Only one table", "Hierarchical structure"], answer: 1 },
    { id: 18, q: "Armstrong's augmentation: X→Y implies:", options: ["Y→X", "XZ→YZ", "X→YZ", "Z→Y"], answer: 1 },
    { id: 19, q: "Lossless decomposition: common attribute must be:", options: ["Any attribute", "Superkey in one of decomposed tables", "Foreign key in both", "Primary key always"], answer: 1 },
    { id: 20, q: "Covering index answers query:", options: ["From main table", "Entirely from index without table access", "Using hash", "Via join"], answer: 1 },
  ]
};
export const DBMS_MOCK_3 = {
  id: "dbms-mock3", label: "DBMS Mock Test 3",
  company: "Amazon / Google / Advanced Pattern", duration: 35, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "CAP theorem: partition-tolerant system can guarantee at most:", options: ["C+A+P", "C+A or C+P or A+P", "Only P", "None"], answer: 1 },
    { id: 2, q: "BASE (NoSQL) stands for:", options: ["Basic Atomic Secure Efficient", "Basically Available Soft state Eventually consistent", "Both wrong", "Binary Atomic Sync Encryption"], answer: 1 },
    { id: 3, q: "2PC (Two-Phase Commit) coordinator sends in phase 1:", options: ["Commit", "Prepare/Vote request", "Abort", "Log flush"], answer: 1 },
    { id: 4, q: "Write skew in snapshot isolation violates:", options: ["Atomicity", "Constraint that involves reading and writing different rows", "BCNF", "2PL"], answer: 1 },
    { id: 5, q: "Saga pattern handles:", options: ["Short transactions", "Long-running distributed transactions with compensating actions", "Deadlocks", "Normalization"], answer: 1 },
    { id: 6, q: "LSM tree (used in Cassandra) is optimized for:", options: ["Range reads", "Write-heavy workloads", "Equality reads only", "Joins"], answer: 1 },
    { id: 7, q: "ARIES recovery: three phases are:", options: ["Backup, Restore, Verify", "Analysis, Redo, Undo", "Log, Replay, Clean", "Check, Fix, Commit"], answer: 1 },
    { id: 8, q: "Optimistic concurrency control validates at:", options: ["Read time", "Commit time", "Lock acquisition", "Transaction start"], answer: 1 },
    { id: 9, q: "Index selectivity: low selectivity (many duplicates) → optimizer prefers:", options: ["Index scan", "Sequential scan (full table scan)", "Hash join", "Sort-merge"], answer: 1 },
    { id: 10, q: "Volcano iterator model uses:", options: ["Push from source", "Pull (get_next) from operator above", "Batch processing", "Parallel only"], answer: 1 },
    { id: 11, q: "5NF deals with:", options: ["Multi-valued deps", "Transitive deps", "Join dependencies", "Partial deps"], answer: 2 },
    { id: 12, q: "Extraneous attribute in FD is one that:", options: ["Has NULL values", "Can be removed without changing closure", "Is multi-valued", "Is not a key"], answer: 1 },
    { id: 13, q: "Timestamp ordering: if read(X) by T2 conflicts with write(X) by T1 and T1 is older:", options: ["T2 aborts", "T1 aborts (younger waits/dies)", "Both abort", "Use 2PL"], answer: 0 },
    { id: 14, q: "Materialized view:", options: ["Virtual table (no data)", "Precomputed result stored on disk", "Temporary table", "Index type"], answer: 1 },
    { id: 15, q: "PostgreSQL EXPLAIN ANALYZE shows:", options: ["Schema only", "Execution plan + actual row counts", "Index definitions", "Trigger code"], answer: 1 },
    { id: 16, q: "Bitmap index best for:", options: ["High cardinality (many unique values)", "Low cardinality (few unique values like gender)", "Primary keys", "Range queries"], answer: 1 },
    { id: 17, q: "DKNF (Domain-Key Normal Form) is:", options: ["Same as BCNF", "Ultimate NF: only domain and key constraints needed", "Weaker than 3NF", "Same as 5NF"], answer: 1 },
    { id: 18, q: "Global deadlock in distributed DB detected by:", options: ["Local wait-for graph only", "Global wait-for graph across nodes", "Timestamps only", "Checkpoints"], answer: 1 },
    { id: 19, q: "Partial index (PostgreSQL) indexes:", options: ["Part of each row", "Only rows matching a condition", "Multi-column subsets", "Derived columns only"], answer: 1 },
    { id: 20, q: "Wound-wait deadlock prevention: older T1 requests resource held by younger T2:", options: ["T1 waits", "T1 wounds (aborts) T2", "T2 waits for T1", "Both restart"], answer: 1 },
  ]
};

export const ALL_DBMS_MOCK_TESTS = [DBMS_MOCK_1, DBMS_MOCK_2, DBMS_MOCK_3];
export const DBMS_CURRICULUM = [DBMS_INTRO_TOPIC, DBMS_NORMAL_TOPIC, DBMS_TRANSACTIONS_TOPIC, DBMS_INDEXING_TOPIC];