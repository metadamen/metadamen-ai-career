// ─── Operating Systems Curriculum Data ───────────────────────────────────────

export const OS_INTRO_TOPIC = {
  id: "os-intro",
  name: "OS Fundamentals & Process Management",
  lessons: ["What is an OS", "Process vs Thread", "Process States", "PCB & Context Switch"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – OS Fundamentals & Process Management",
      body: `🔹 Operating System = Software that manages hardware and provides services to programs.

📌 OS Functions:
• Process Management: create, schedule, terminate processes
• Memory Management: allocate/deallocate RAM
• File System Management: files, directories, permissions
• I/O Management: device drivers, buffering
• Security & Protection: user authentication, access control

📌 Process vs Thread:
Process: independent program with its own memory space
Thread: lightweight unit within a process, shares memory

Process:               Thread:
Own address space      Shared address space
Expensive to create    Cheap to create
IPC needed to communicate  Direct memory sharing
More fault isolated    Less isolated (crash = crash all)

📌 Process States:
New → Ready → Running → Waiting/Blocked → Terminated
(Also: Suspended Ready, Suspended Blocked)

📌 PCB (Process Control Block) contains:
PID | Process State | CPU Registers | PC (Program Counter)
| Memory limits | Open files | Scheduling info

📌 Context Switch:
• Save PCB of current process
• Load PCB of next process
• Overhead: pure CPU time lost (not useful work)

🧠 Tip: Threads share code, data, heap BUT have own stack and registers!`,
    },
    {
      title: "📘 Lesson 2 – CPU Scheduling Algorithms",
      body: `📌 Scheduling Criteria:
• CPU Utilization: keep CPU busy
• Throughput: processes completed per unit time
• Turnaround Time: submission to completion
• Waiting Time: time spent in ready queue
• Response Time: first response time (interactive systems)

📌 Scheduling Algorithms:
FCFS (First Come First Served):
  Non-preemptive, simple, convoy effect (long job blocks others)
  Average WT can be high

SJF (Shortest Job First):
  Minimum average waiting time (optimal for non-preemptive)
  Preemptive version = SRTF (Shortest Remaining Time First)
  Problem: starvation of long processes, need to know burst time

Round Robin (RR):
  Time quantum q → each process gets q time, then preempted
  Good for time-sharing | High q = FCFS, Low q = overhead
  Average WT = good for interactive

Priority Scheduling:
  Higher priority runs first
  Preemptive or non-preemptive
  Problem: starvation → Solution: Aging (gradually increase priority)

Multilevel Queue:
  Multiple queues with different priorities and algorithms per queue

📌 Gantt Chart Calculations:
  Turnaround Time = Completion Time - Arrival Time
  Waiting Time = Turnaround Time - Burst Time
  Response Time = First CPU - Arrival Time

🧠 Cheat: SJF = optimal average WT | RR = best response time
Preemptive > Non-preemptive for interactive systems`,
    },
  ],
  questions: [
    { q: "Which is NOT a function of an Operating System?", options: ["Process management", "Memory management", "Network protocol design", "File system management"], answer: 2 },
    { q: "PCB stands for:", options: ["Process Control Block", "Program Counter Block", "Processor Cache Buffer", "Process Code Base"], answer: 0 },
    { q: "Which scheduling algorithm has minimum average waiting time?", options: ["FCFS", "Round Robin", "SJF", "Priority"], answer: 2 },
    { q: "Threads within the same process share:", options: ["Stack and registers", "Code, data, heap memory", "PCB", "Program counter"], answer: 1 },
    { q: "Context switch involves:", options: ["Saving and loading PCBs", "Creating new process", "Memory allocation", "File I/O"], answer: 0 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (OS Interview Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "SRTF is the preemptive version of:", options: ["FCFS", "Priority", "SJF", "Round Robin"], answer: 2 },
        { q: "Starvation in priority scheduling is solved by:", options: ["Increasing time quantum", "Aging (gradually increase priority)", "Using FCFS", "Reducing processes"], answer: 1 },
        { q: "Turnaround time = ?", options: ["Burst time - Waiting time", "Completion time - Arrival time", "Completion time - Burst time", "Arrival time + Burst time"], answer: 1 },
        { q: "Round Robin is best suited for:", options: ["Batch processing", "Real-time systems", "Time-sharing systems", "Embedded systems"], answer: 2 },
        { q: "Which scheduling is non-preemptive by default?", options: ["SRTF", "Round Robin", "FCFS", "Preemptive Priority"], answer: 2 },
        { q: "Convoy effect occurs in:", options: ["SJF", "FCFS", "Round Robin", "Priority"], answer: 1 },
        { q: "Process in 'Waiting' state is waiting for:", options: ["CPU allocation", "I/O or event completion", "Memory", "Another process"], answer: 1 },
        { q: "A process with PID=1 in Linux is:", options: ["The kernel", "init/systemd", "User shell", "First user application"], answer: 1 },
        { q: "Fork() system call creates:", options: ["A thread", "A child process (copy of parent)", "A new file", "A socket"], answer: 1 },
        { q: "Zombie process is:", options: ["Process in infinite loop", "Process that completed but parent hasn't read exit status", "Process with no memory", "Orphan process"], answer: 1 },
        { q: "Multilevel feedback queue allows:", options: ["Fixed priority", "Processes to move between queues based on behavior", "Only batch jobs", "Only I/O bound"], answer: 1 },
        { q: "Which state can a process NOT go directly from Running to?", options: ["Waiting", "Ready", "Terminated", "New"], answer: 3 },
        { q: "User-level threads vs kernel-level threads: kernel-level threads:", options: ["Are faster to create", "Are managed by OS, can use multiple cores", "Share one CPU always", "Cannot block independently"], answer: 1 },
        { q: "Preemptive scheduling can interrupt a process:", options: ["Never", "Only on I/O", "At any time when higher priority arrives", "Only at I/O completion"], answer: 2 },
        { q: "Average waiting time for FCFS with processes [P1=24ms, P2=3ms, P3=3ms] arriving at t=0?", options: ["5.67 ms", "17 ms", "10 ms", "24 ms"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced OS Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "CFS (Completely Fair Scheduler) in Linux uses:", options: ["Round Robin", "Red-black tree with virtual runtime", "FCFS", "Priority queues"], answer: 1 },
        { q: "Real-time scheduling algorithm EDF (Earliest Deadline First) is:", options: ["Non-preemptive only", "Optimal preemptive algorithm for single CPU RT", "Used in desktop Linux", "Same as RR"], answer: 1 },
        { q: "Copy-on-Write (COW) in fork() means:", options: ["Child immediately copies all pages", "Pages shared until one writes (then copy)", "Only code is copied", "No copying ever"], answer: 1 },
        { q: "exec() system call after fork() does:", options: ["Creates another child", "Replaces process image with new program", "Terminates parent", "Waits for parent"], answer: 1 },
        { q: "Inter-Process Communication (IPC) methods include:", options: ["Shared memory, message passing, pipes, sockets", "Only shared memory", "Only signals", "Only files"], answer: 0 },
        { q: "Priority inversion occurs when:", options: ["High priority waits for low priority holding a resource", "Low priority gets more CPU", "Priorities are equal", "Starvation of all"], answer: 0 },
        { q: "Priority Inheritance solves:", options: ["Deadlock", "Priority inversion by temporarily raising low priority holder", "Starvation", "Memory leaks"], answer: 1 },
        { q: "POSIX threads (pthreads) are:", options: ["OS-level processes", "Kernel-level threads following POSIX standard", "User-level only", "Windows only"], answer: 1 },
        { q: "Scheduler affinity means:", options: ["Process prefers certain CPU cores", "All processes on one CPU", "Thread binding to RAM", "I/O preference"], answer: 0 },
        { q: "Linux 'nice' value range and effect:", options: ["-20 to +19; lower nice = higher priority", "0 to 100; higher = higher priority", "1 to 10; fixed mapping", "Not related to priority"], answer: 0 },
      ]
    }
  ]
};

export const OS_MEMORY_TOPIC = {
  id: "os-memory",
  name: "Memory Management & Virtual Memory",
  lessons: ["Contiguous Allocation", "Paging & Segmentation", "Virtual Memory & Demand Paging", "Page Replacement"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Paging & Segmentation",
      body: `📌 Memory Management Goals:
• Relocation: process can run at any physical address
• Protection: process cannot access others' memory
• Sharing: shared libraries, IPC
• Logical organization: separate code/data/stack segments

📌 Contiguous Allocation:
  Fixed partition: fixed size, internal fragmentation
  Variable partition: variable size, external fragmentation
  Compaction: move processes to create free contiguous space

📌 Paging:
• Physical memory divided into frames (same size)
• Logical memory divided into pages (same size)
• Page Table maps page → frame
• Page size = 4KB typically
• No external fragmentation! Internal fragmentation in last page only
• Virtual Address: Page Number | Offset
• Translation: frame = PageTable[pageNum]; physAddr = frame × pageSize + offset

📌 TLB (Translation Lookaside Buffer):
• Cache for page table entries
• Hit: O(1) | Miss: additional memory access
• Effective Access Time = α × (TLB time + mem) + (1-α) × (TLB time + 2×mem)
  where α = TLB hit rate

📌 Segmentation:
• Memory divided into logical segments (code, stack, data, heap)
• Variable size segments → external fragmentation possible
• Segment table: base + limit for each segment
• Protection: different permissions per segment

🧠 Cheat: Paging → no external fragmentation | Segmentation → logical division`,
    },
    {
      title: "📘 Lesson 2 – Virtual Memory & Page Replacement",
      body: `📌 Virtual Memory:
• Allows process to use more memory than physically available
• Pages stored on disk (swap space) when not in RAM
• Demand Paging: load page only when accessed
• Page Fault: page not in RAM → OS loads from disk

📌 Page Fault Handling:
1. Trap to OS
2. Check if valid reference (check page table)
3. Find free frame
4. Load page from disk to frame
5. Update page table
6. Restart instruction

📌 Page Replacement Algorithms:
FIFO (First In First Out):
  Replace oldest page; simple but Belady's anomaly possible
  (more frames → more page faults for certain strings)

Optimal (OPT):
  Replace page not used for longest time in future
  Best possible but NOT implementable (needs future knowledge)
  Used as benchmark

LRU (Least Recently Used):
  Replace page not used for longest time in past
  Stack implementation or Counter implementation
  No Belady's anomaly, good approximation of OPT

Clock (Second Chance):
  FIFO + reference bit
  If reference bit=1: give second chance, clear bit, move on
  If reference bit=0: replace

📌 Thrashing:
• Process spends more time page faulting than executing
• Cause: too many processes, not enough frames per process
• Solution: Working Set Model, Page Fault Frequency

📌 Copy-on-Write:
• fork() shares pages until one process writes
• Efficient memory usage after fork

🧠 Cheat: OPT=best but not possible | LRU=best practical | FIFO=simplest
Thrashing fix → reduce degree of multiprogramming`,
    },
  ],
  questions: [
    { q: "Which memory allocation technique has no external fragmentation?", options: ["Contiguous allocation", "Segmentation", "Paging", "Variable partition"], answer: 2 },
    { q: "TLB is a cache for:", options: ["Disk blocks", "Page table entries", "CPU registers", "File descriptors"], answer: 1 },
    { q: "Page fault occurs when:", options: ["Invalid memory access", "Page not in RAM", "TLB miss", "Frame is full"], answer: 1 },
    { q: "Which page replacement algorithm is optimal but not implementable?", options: ["FIFO", "LRU", "OPT", "Clock"], answer: 2 },
    { q: "Thrashing occurs when:", options: ["CPU is idle", "Process spends more time paging than executing", "Memory is full", "Too few processes"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (OS Memory Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Internal fragmentation occurs in:", options: ["Variable partition", "Paging (last page)", "Segmentation", "Linked allocation"], answer: 1 },
        { q: "External fragmentation occurs in:", options: ["Paging", "Fixed partition", "Variable partition / Segmentation", "Demand paging"], answer: 2 },
        { q: "Page size is typically:", options: ["1KB", "2KB", "4KB", "16KB"], answer: 2 },
        { q: "Belady's anomaly occurs in which algorithm?", options: ["LRU", "OPT", "FIFO", "Clock"], answer: 2 },
        { q: "Working Set Model is used to prevent:", options: ["Deadlock", "Thrashing", "Starvation", "Page table overflow"], answer: 1 },
        { q: "Effective Access Time with TLB hit rate 80%, TLB=10ns, memory=100ns?", options: ["90ns", "88ns", "110ns", "120ns"], answer: 1 },
        { q: "Demand paging loads pages:", options: ["At process start", "Only when accessed", "Based on prediction", "All at once"], answer: 1 },
        { q: "Swap space is located on:", options: ["RAM", "CPU cache", "Disk", "ROM"], answer: 2 },
        { q: "Segmentation protects memory using:", options: ["Page table", "Base and limit registers per segment", "TLB only", "MMU flags"], answer: 1 },
        { q: "In paging, physical address = ?", options: ["Page number × page size", "Frame number × page size + offset", "Page number + offset", "Virtual address directly"], answer: 1 },
        { q: "LRU page replacement with frames=[1,2,3], page string=[1,2,3,4,1,2,5,1,2,3,4,5]. Page faults?", options: ["6", "7", "8", "9"], answer: 2 },
        { q: "Copy-on-Write (COW) is used with which system call?", options: ["exec()", "fork()", "wait()", "pipe()"], answer: 1 },
        { q: "Multi-level paging reduces:", options: ["Physical memory usage", "Size of page table in memory", "Number of page faults", "TLB misses"], answer: 1 },
        { q: "Inverted page table has:", options: ["One entry per virtual page", "One entry per physical frame", "One entry per process", "Variable entries"], answer: 1 },
        { q: "Memory-mapped files allow:", options: ["Treating file as array in virtual address space", "Files in ROM", "Direct hardware access", "Shared physical memory"], answer: 0 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced Memory Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "NUMA (Non-Uniform Memory Access) affects OS scheduling by:", options: ["Ignoring memory location", "Preferring tasks near their memory nodes", "Always using remote memory", "Requiring special CPUs"], answer: 1 },
        { q: "Huge pages (2MB/1GB) reduce:", options: ["Physical memory", "TLB pressure (fewer entries needed)", "Page faults", "Swap usage"], answer: 1 },
        { q: "Linux OOM Killer selects process to kill based on:", options: ["PID order", "oom_score (memory usage × runtime)", "Lowest priority", "Newest process"], answer: 1 },
        { q: "Kernel virtual memory mapping (kernel space) is:", options: ["Separate per process", "Shared across all processes (same physical pages)", "In swap always", "Read-only always"], answer: 1 },
        { q: "Transparent Huge Pages (THP) in Linux:", options: ["Require manual allocation", "Automatically use huge pages when beneficial", "Only for kernel", "Require special hardware"], answer: 1 },
        { q: "Memory balloon driver in VMs is used to:", options: ["Expand physical RAM", "Reclaim memory from guest for hypervisor", "Encrypt memory", "Compress pages"], answer: 1 },
        { q: "ASLR (Address Space Layout Randomization) prevents:", options: ["Deadlock", "Buffer overflow exploits by randomizing addresses", "Memory leaks", "Thrashing"], answer: 1 },
        { q: "Page coloring in OS scheduling ensures:", options: ["Visual OS themes", "Cache efficiency by mapping pages to specific cache sets", "NUMA balance", "Security"], answer: 1 },
        { q: "kswapd in Linux kernel is responsible for:", options: ["Kernel scheduling", "Swapping pages out to disk when memory is low", "File caching", "Network buffers"], answer: 1 },
        { q: "What is a memory fence/barrier instruction used for?", options: ["Prevent speculative execution past barrier", "Allocate memory", "Free memory", "Page fault handling"], answer: 0 },
      ]
    }
  ]
};

export const OS_DEADLOCK_TOPIC = {
  id: "os-deadlock",
  name: "Deadlocks & Synchronization",
  lessons: ["Deadlock Conditions", "Banker's Algorithm", "Mutex & Semaphore", "Classic Problems"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Deadlocks: Detection & Prevention",
      body: `📌 Deadlock = Set of processes blocked forever, each waiting for resource held by another.

📌 Coffman's 4 Necessary Conditions (ALL must hold):
1. Mutual Exclusion: resource held by at most one process
2. Hold and Wait: process holds resource while waiting for more
3. No Preemption: resource cannot be forcibly taken
4. Circular Wait: P1 waits for P2, P2 waits for P3, P3 waits for P1

📌 Deadlock Handling:
• Prevention: ensure at least one condition never holds
• Avoidance: Banker's Algorithm (safe state check)
• Detection + Recovery: allow deadlock, detect, then recover
• Ignorance: ostrich algorithm (Windows/Linux default for rare deadlocks)

📌 Banker's Algorithm (Avoidance):
  Need[i][j] = Max[i][j] - Allocation[i][j]
  Safety Algorithm:
  1. Find process with Need ≤ Available → runs to completion, releases resources
  2. Add released resources to Available
  3. Repeat until all processes run → SAFE STATE
  If no such process found → UNSAFE (potential deadlock)

📌 Resource Allocation Graph:
• Request edge: P → R (process requests resource)
• Assignment edge: R → P (resource assigned to process)
• Cycle with single instance each → DEADLOCK
• Cycle with multiple instances → MAY be deadlock (check)

📌 Recovery from Deadlock:
• Process termination: kill all or one at a time
• Resource preemption: take resource from process

🧠 Tip: Prevention eliminates condition | Avoidance stays in safe state | Detection = react after!`,
    },
    {
      title: "📘 Lesson 2 – Synchronization: Mutex, Semaphore & Classic Problems",
      body: `📌 Race Condition: outcome depends on execution order of concurrent processes.

📌 Critical Section Problem Requirements:
1. Mutual Exclusion: only one process in CS at a time
2. Progress: if no one in CS, decision on who enters is finite
3. Bounded Waiting: limit on how long process waits

📌 Solutions:
Mutex (Mutual Exclusion Lock):
  lock() → enter critical section
  unlock() → leave critical section
  Binary: locked or unlocked

Semaphore:
  Counting semaphore: integer value, wait(P) decrements, signal(V) increments
  Binary semaphore = mutex
  wait(S): if S > 0: S--; else block process
  signal(S): if processes waiting: wake one; else S++

Spinlock: busy-wait loop checking lock (wastes CPU, good for short waits on multi-core)

📌 Classic Synchronization Problems:
Producer-Consumer (Bounded Buffer):
  Semaphores: empty(n), full(0), mutex(1)
  Producer: wait(empty), wait(mutex), add item, signal(mutex), signal(full)
  Consumer: wait(full), wait(mutex), remove, signal(mutex), signal(empty)

Readers-Writers:
  Multiple readers can read simultaneously
  Writer needs exclusive access
  Priority variants: reader-priority (writers starve) vs writer-priority

Dining Philosophers:
  5 philosophers, 5 chopsticks (resources)
  Solutions: resource ordering, one waiter, 4 philosophers max
  Deadlock if all pick left chopstick simultaneously

📌 Monitors:
  High-level synchronization: condition variables + mutex together
  Java synchronized keyword = monitor
  wait() and notifyAll() are monitor operations

🧠 Cheat: Semaphore = counter + blocking | Mutex = binary semaphore with ownership
Deadlock needs ALL 4 Coffman conditions!`,
    },
  ],
  questions: [
    { q: "Which is NOT one of Coffman's deadlock conditions?", options: ["Mutual Exclusion", "Hold and Wait", "Priority Inversion", "Circular Wait"], answer: 2 },
    { q: "Banker's Algorithm is used for deadlock:", options: ["Prevention", "Avoidance", "Detection", "Recovery"], answer: 1 },
    { q: "Binary semaphore is equivalent to:", options: ["Counting semaphore", "Mutex", "Spinlock", "Monitor"], answer: 1 },
    { q: "Race condition occurs when:", options: ["Network fails", "Two processes access shared resource concurrently with at least one writing", "Deadlock happens", "CPU overloads"], answer: 1 },
    { q: "In Producer-Consumer problem, 'full' semaphore tracks:", options: ["Empty buffer slots", "Filled buffer slots", "Mutex state", "Producer count"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 12 Questions (OS Sync Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "To prevent Circular Wait, assign:", options: ["Same priority to all", "Total ordering to resources, acquire in order", "Random order", "No ordering"], answer: 1 },
        { q: "Spinlock is best for:", options: ["Long critical sections", "I/O operations", "Short critical sections on multi-core", "Single-core systems"], answer: 2 },
        { q: "Monitor provides:", options: ["Only mutex", "Condition variables + mutual exclusion", "Semaphore only", "Message passing"], answer: 1 },
        { q: "In Dining Philosophers, one solution picks up both chopsticks atomically. This prevents:", options: ["Starvation", "Deadlock by preventing hold-and-wait", "Priority inversion", "Livelock"], answer: 1 },
        { q: "Livelock differs from deadlock because:", options: ["No resources involved", "Processes are active but make no progress", "Only one process blocked", "Hardware issue"], answer: 1 },
        { q: "Readers-Writers problem: reader-priority solution can cause:", options: ["Deadlock", "Writer starvation", "Reader starvation", "No synchronization"], answer: 1 },
        { q: "wait(S) in semaphore: if S=0, the process:", options: ["Continues anyway", "Returns error", "Blocks", "Terminates"], answer: 2 },
        { q: "Peterson's algorithm solves critical section for:", options: ["N processes", "2 processes", "Distributed systems", "Multi-core only"], answer: 1 },
        { q: "Test-and-Set instruction is used to implement:", options: ["Memory allocation", "Mutex/spinlock atomically", "Scheduling", "I/O"], answer: 1 },
        { q: "If resource allocation graph has a cycle with single-instance resources:", options: ["May be deadlock", "Definitely deadlock", "No deadlock", "Needs Banker's check"], answer: 1 },
        { q: "Recovery from deadlock by resource preemption requires:", options: ["Terminating process", "Rolling back to safe state", "Both killing and rollback", "Neither"], answer: 1 },
        { q: "Need matrix in Banker's = Max - ?", options: ["Available", "Allocation", "Request", "Safe"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced OS Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Compare-and-Swap (CAS) is used for:", options: ["Memory allocation", "Lock-free data structures", "Page fault handling", "Scheduling"], answer: 1 },
        { q: "RCU (Read-Copy-Update) in Linux kernel allows:", options: ["Only one reader at a time", "Multiple concurrent readers without locking", "Writer priority", "Deadlock prevention"], answer: 1 },
        { q: "Futex (Fast Userspace Mutex) reduces:", options: ["Context switches by checking in userspace first", "Memory usage", "CPU usage always", "System calls always"], answer: 0 },
        { q: "ABA problem in lock-free programming occurs when:", options: ["Value changes from A to B", "Value changes A→B→A, CAS sees A and incorrectly succeeds", "Two threads write same value", "Memory order issue"], answer: 1 },
        { q: "Memory model 'sequential consistency' guarantees:", options: ["Fastest execution", "All threads see same global order of operations", "No synchronization needed", "Hardware optimization"], answer: 1 },
        { q: "Priority ceiling protocol prevents:", options: ["Deadlock only", "Both deadlock and priority inversion", "Starvation only", "Race conditions only"], answer: 1 },
        { q: "Transactional Memory (HTM/STM) provides:", options: ["Database transactions only", "Optimistic concurrency control for memory regions", "Pessimistic locking", "Message passing"], answer: 1 },
        { q: "In POSIX, pthread_cond_wait() atomically:", options: ["Locks mutex and waits", "Releases mutex and waits for condition", "Signals other threads", "Creates new thread"], answer: 1 },
        { q: "The dining philosophers solution using resource hierarchy:", options: ["Lets all grab left first", "Assigns numbers to chopsticks; grab lower number first", "Uses a waiter semaphore", "Randomizes pickup order"], answer: 1 },
        { q: "Linux kernel uses which synchronization for interrupt handlers?", options: ["Mutex (can sleep)", "Spinlock (cannot sleep)", "Semaphore", "Monitor"], answer: 1 },
      ]
    }
  ]
};

export const OS_FILES_TOPIC = {
  id: "os-files",
  name: "File Systems & I/O Management",
  lessons: ["File System Structure", "Disk Scheduling", "File Allocation", "I/O Subsystem"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – File Systems & Allocation Methods",
      body: `📌 File System Functions:
• Naming: human-readable names → inode numbers
• Organization: directories, hierarchical structure
• Storage: efficient disk space allocation
• Protection: permissions (rwx), ACLs
• Recovery: journaling, fsck

📌 File Allocation Methods:
Contiguous Allocation:
  + Fast sequential and random access
  - External fragmentation, need to know file size upfront
  Used by: CDs, Blu-ray

Linked Allocation:
  Each block has pointer to next block
  + No external fragmentation
  - Slow random access (O(n) to reach nth block)
  FAT (File Allocation Table): linked list in table form
  Used by: Windows FAT32

Indexed Allocation:
  Index block contains all block pointers
  + Fast random access
  - Overhead of index block
  UNIX inode: direct + indirect + double indirect + triple indirect blocks

📌 Directory Structures:
• Single-level: one directory for all files (flat)
• Two-level: separate directory per user
• Tree: hierarchical (modern OS)
• Acyclic graph: shared files via links (hard/soft links)

📌 inode (Unix/Linux):
• Stores: file metadata (permissions, size, timestamps, owner)
• Does NOT store: filename (stored in directory entry)
• Contains: direct block pointers (12) + indirect + double + triple

🧠 Tip: inode = everything about file EXCEPT name and content!`,
    },
    {
      title: "📘 Lesson 2 – Disk Scheduling & I/O Management",
      body: `📌 Disk Structure:
• Platter → Track → Sector (512B or 4KB)
• Seek time: moving arm to correct track (dominant)
• Rotational latency: waiting for sector to rotate under head
• Transfer time: reading/writing data

📌 Disk Scheduling Algorithms:
FCFS: serve requests in order received
  Simple, fair, poor performance

SSTF (Shortest Seek Time First):
  Serve nearest request first
  Like SJF: minimum seeks but starvation of far requests

SCAN (Elevator):
  Move arm in one direction serving requests, then reverse
  Like elevator algorithm

C-SCAN (Circular SCAN):
  Only serves requests in one direction, jumps to other end
  More uniform wait time than SCAN

LOOK / C-LOOK:
  Like SCAN/C-SCAN but only goes as far as last request (not end of disk)
  Better than SCAN/C-SCAN in practice

📌 RAID Levels:
RAID 0: Striping only, no redundancy (performance ↑, no fault tolerance)
RAID 1: Mirroring (full copy), 50% overhead
RAID 5: Striping + distributed parity, can recover 1 disk failure
RAID 6: 2 parity blocks, can recover 2 disk failures
RAID 10: RAID 1+0 (mirror then stripe), best performance + fault tolerance

📌 I/O Techniques:
• Programmed I/O (polling): CPU checks device constantly
• Interrupt-driven I/O: device interrupts CPU when ready
• DMA (Direct Memory Access): device transfers to RAM without CPU, then interrupts

🧠 Cheat: SSTF=min seeks | C-LOOK=best practice | RAID 5=storage efficiency`,
    },
  ],
  questions: [
    { q: "Which file allocation method allows fast random access?", options: ["Contiguous", "Linked", "Indexed (inode)", "FAT"], answer: 2 },
    { q: "inode does NOT store:", options: ["File size", "Permissions", "Filename", "Timestamps"], answer: 2 },
    { q: "RAID 1 provides:", options: ["Performance only", "Mirroring (full copy)", "Parity based recovery", "No redundancy"], answer: 1 },
    { q: "DMA transfers data:", options: ["Via CPU always", "Directly between device and memory", "Via cache only", "Via registers"], answer: 1 },
    { q: "SSTF disk scheduling can cause:", options: ["Belady's anomaly", "Starvation of far requests", "Deadlock", "Thrashing"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 10 Questions (OS File/IO Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Journaling file systems (ext4, NTFS) prevent:", options: ["Data loss from disk failure", "Corruption from incomplete writes after crash", "Fragmentation", "Slow access"], answer: 1 },
        { q: "Hard link vs soft link: hard link:", options: ["Points to filename", "Points to inode directly", "Breaks if original deleted", "Cross-filesystem allowed"], answer: 1 },
        { q: "C-SCAN differs from SCAN in that:", options: ["It goes both directions", "It only moves in one direction, jumps back to start", "It serves requests randomly", "It's slower"], answer: 1 },
        { q: "RAID 5 requires minimum how many disks?", options: ["2", "3", "4", "5"], answer: 1 },
        { q: "FAT32 stores file allocation using:", options: ["B-tree", "Linked list table at start of disk", "Indexed allocation", "Contiguous map"], answer: 1 },
        { q: "Interrupt-driven I/O is better than polling because:", options: ["Faster always", "CPU free to do other work while device operates", "No driver needed", "Less memory usage"], answer: 1 },
        { q: "Linux VFS (Virtual File System) layer allows:", options: ["Running any OS on Linux", "Uniform interface for different file systems (ext4, NFS, FAT)", "Virtual machines", "RAM disk only"], answer: 1 },
        { q: "Triple indirect block in inode adds:", options: ["3 more direct blocks", "3 levels of indirection for very large files", "3 inodes", "3 partitions"], answer: 1 },
        { q: "ext4 default block size?", options: ["512B", "1KB", "4KB", "8KB"], answer: 2 },
        { q: "Which disk scheduling performs best for HDD with random workload?", options: ["FCFS", "SSTF (seeks shortest)", "C-LOOK", "Round Robin"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced OS Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "B-tree is used in file system for:", options: ["Sorting files", "Directory indexing and file system metadata", "Block allocation", "Page tables"], answer: 1 },
        { q: "Copy-on-Write file systems (ZFS, Btrfs) prevent:", options: ["Slow writes", "Corruption from partial writes; always consistent on disk", "Fragmentation", "Large files"], answer: 1 },
        { q: "NVMe SSDs have much lower latency than SATA SSDs because:", options: ["Different connector", "Direct PCIe connection, bypassing AHCI/SATA bottleneck", "Better NAND", "More channels"], answer: 1 },
        { q: "Log-structured file system (LFS) writes data:", options: ["In-place updates", "Always sequentially to a log at end of disk", "Randomly for performance", "Via journaling only"], answer: 1 },
        { q: "TRIM command for SSDs does:", options: ["Trim file names", "Informs SSD which blocks are deleted (for garbage collection)", "Trims partition size", "Reduce file size"], answer: 1 },
        { q: "Write amplification in SSDs occurs because:", options: ["SSDs write more data than requested due to page/block erase", "SSDs are slow", "OS writes duplicates", "Controller bug"], answer: 0 },
        { q: "Distributed file system (NFS, HDFS) main challenge?", options: ["Speed", "Consistency across multiple nodes (CAP theorem)", "Storage cost", "File naming"], answer: 1 },
        { q: "fsync() vs fdatasync() difference:", options: ["Same operation", "fsync flushes data+metadata; fdatasync flushes data only", "fdatasync is faster but less safe", "B and C both"], answer: 3 },
        { q: "Memory-mapped I/O vs Port-mapped I/O:", options: ["Same thing", "Memory-mapped uses same address space as RAM; port-mapped uses special I/O instructions", "Port-mapped is faster", "No difference on x86-64"], answer: 1 },
        { q: "Linux epoll vs select for I/O multiplexing:", options: ["Same complexity", "epoll is O(1) for event detection vs O(n) for select", "select is newer", "epoll only for sockets"], answer: 1 },
      ]
    }
  ]
};

export const OS_MOCK_1 = {
  id: "os-mock1", label: "OS Mock Test 1",
  company: "TCS / Infosys OS Pattern", duration: 25, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "OS stands for:", options: ["Open System", "Operating System", "Output System", "Optical System"], answer: 1 },
    { id: 2, q: "Which scheduling has minimum average waiting time?", options: ["FCFS", "RR", "SJF", "Priority"], answer: 2 },
    { id: 3, q: "PCB contains:", options: ["File data", "Process state and registers", "Memory pages", "Disk blocks"], answer: 1 },
    { id: 4, q: "Page fault means:", options: ["Invalid memory access", "Page not in RAM", "TLB miss", "Frame overflow"], answer: 1 },
    { id: 5, q: "Deadlock requires how many Coffman conditions?", options: ["2", "3", "4", "5"], answer: 2 },
    { id: 6, q: "Semaphore wait() operation:", options: ["Increments counter", "Decrements counter, blocks if 0", "Signals other", "Resets"], answer: 1 },
    { id: 7, q: "Which replacement has Belady's anomaly?", options: ["LRU", "OPT", "FIFO", "Clock"], answer: 2 },
    { id: 8, q: "Banker's algorithm is for deadlock:", options: ["Prevention", "Avoidance", "Detection", "Recovery"], answer: 1 },
    { id: 9, q: "inode does NOT store:", options: ["Size", "Permissions", "Filename", "Owner"], answer: 2 },
    { id: 10, q: "RAID 5 can recover how many disk failures?", options: ["0", "1", "2", "3"], answer: 1 },
    { id: 11, q: "Thrashing means:", options: ["CPU overload", "More time paging than executing", "Deadlock state", "Memory error"], answer: 1 },
    { id: 12, q: "Fork() creates:", options: ["Thread", "Child process", "New file", "Socket"], answer: 1 },
    { id: 13, q: "Round Robin is best for:", options: ["Batch", "Real-time", "Time-sharing", "I/O bound only"], answer: 2 },
    { id: 14, q: "Mutex provides:", options: ["Multiple access", "Mutual exclusion (one at a time)", "Semaphore counting", "Message passing"], answer: 1 },
    { id: 15, q: "Context switch saves:", options: ["File data", "PCB (registers, state)", "Page table", "Disk state"], answer: 1 },
    { id: 16, q: "SSTF disk scheduling minimizes:", options: ["Rotational latency", "Seek time", "Transfer time", "Cylinder distance"], answer: 1 },
    { id: 17, q: "Virtual memory allows:", options: ["Faster CPU", "Process to use more than physical RAM", "Better I/O", "More processes on CPU"], answer: 1 },
    { id: 18, q: "Which provides no external fragmentation?", options: ["Contiguous", "Segmentation", "Paging", "Variable partition"], answer: 2 },
    { id: 19, q: "DMA stands for:", options: ["Direct Memory Access", "Dynamic Memory Allocation", "Disk Memory Area", "Data Management Access"], answer: 0 },
    { id: 20, q: "Shortest Remaining Time First (SRTF) is preemptive version of:", options: ["FCFS", "Priority", "SJF", "RR"], answer: 2 },
  ]
};

export const OS_MOCK_2 = {
  id: "os-mock2", label: "OS Mock Test 2",
  company: "Amazon / Microsoft OS Pattern", duration: 30, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "Race condition requires what condition to cause bugs?", options: ["Sequential execution", "Concurrent access + shared resource + at least one write", "Deadlock", "Memory error"], answer: 1 },
    { id: 2, q: "Copy-on-Write after fork() copies pages:", options: ["Immediately", "Only when written", "Never", "At exec()"], answer: 1 },
    { id: 3, q: "LRU page replacement replaces:", options: ["Most recently used", "Least frequently used", "Least recently used", "Oldest loaded"], answer: 2 },
    { id: 4, q: "Producer-Consumer uses how many semaphores?", options: ["1", "2", "3", "4"], answer: 2 },
    { id: 5, q: "Circular Wait prevention assigns:", options: ["Equal priority", "Total ordering to resources", "Random priority", "Process IDs"], answer: 1 },
    { id: 6, q: "Process zombie state means:", options: ["Infinite loop", "Completed but parent not read exit status", "No memory", "Suspended"], answer: 1 },
    { id: 7, q: "Indexed file allocation uses:", options: ["Pointers in each block", "Index block with all pointers", "Contiguous blocks", "FAT table"], answer: 1 },
    { id: 8, q: "TLB hit rate 90%, TLB=10ns, memory=100ns. EAT?", options: ["109ns", "100ns", "119ns", "110ns"], answer: 0 },
    { id: 9, q: "Aging in scheduling prevents:", options: ["Deadlock", "Starvation", "Race condition", "Thrashing"], answer: 1 },
    { id: 10, q: "Journaling prevents:", options: ["Slow writes", "File system corruption after crash", "Fragmentation", "Out of disk space"], answer: 1 },
    { id: 11, q: "Hard link and original file share:", options: ["Filename", "inode", "Directory entry", "Contents only"], answer: 1 },
    { id: 12, q: "RAID 0 provides:", options: ["Redundancy only", "Performance (striping) no redundancy", "Mirroring", "Parity"], answer: 1 },
    { id: 13, q: "Spinlock is inappropriate for:", options: ["Multi-core short CS", "Single core (wastes CPU)", "Kernel interrupt handlers", "Short critical sections"], answer: 1 },
    { id: 14, q: "Demand paging loads pages:", options: ["At startup", "When accessed (on page fault)", "Predicted by OS", "All at once"], answer: 1 },
    { id: 15, q: "LOOK disk algorithm is better than SCAN because:", options: ["Faster direction change", "Doesn't go to disk ends, only to last request", "More complex", "Less fair"], answer: 1 },
    { id: 16, q: "exec() after fork() does:", options: ["Creates another child", "Replaces process image", "Waits for parent", "Terminates"], answer: 1 },
    { id: 17, q: "Convoy effect is a problem with:", options: ["SJF", "FCFS", "Round Robin", "Priority"], answer: 1 },
    { id: 18, q: "Working Set Model addresses:", options: ["Deadlock", "Thrashing by allocating based on working set", "Race conditions", "Disk scheduling"], answer: 1 },
    { id: 19, q: "Peterson's algorithm solves CS for:", options: ["N processes", "2 processes", "Distributed", "Multi-core"], answer: 1 },
    { id: 20, q: "RAID 10 combines:", options: ["RAID 0 and RAID 5", "RAID 1 and RAID 0", "RAID 5 and RAID 6", "RAID 1 and RAID 5"], answer: 1 },
  ]
};

export const OS_MOCK_3 = {
  id: "os-mock3", label: "OS Mock Test 3",
  company: "Google / Advanced OS Pattern", duration: 35, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "CFS (Linux scheduler) uses:", options: ["Round Robin", "Red-black tree + virtual runtime", "FCFS", "Priority queue"], answer: 1 },
    { id: 2, q: "RCU allows:", options: ["One reader at a time", "Multiple readers without locking", "Writer priority", "Deadlock prevention"], answer: 1 },
    { id: 3, q: "ABA problem occurs in:", options: ["Mutex usage", "Lock-free CAS operations", "Semaphore", "Monitor"], answer: 1 },
    { id: 4, q: "NUMA-aware scheduling prefers:", options: ["Ignoring memory location", "Running tasks near their memory", "Remote memory always", "Single CPU"], answer: 1 },
    { id: 5, q: "ASLR prevents:", options: ["Memory leaks", "Buffer overflow exploits", "Deadlock", "Thrashing"], answer: 1 },
    { id: 6, q: "Huge pages (2MB) reduce:", options: ["Physical memory", "TLB pressure", "Page faults", "Swap"], answer: 1 },
    { id: 7, q: "Copy-on-Write file systems (ZFS, Btrfs) guarantee:", options: ["Faster writes", "Atomic consistency on crash", "Less space", "No journaling needed due to COW"], answer: 3 },
    { id: 8, q: "NVMe advantage over SATA SSD:", options: ["Better NAND", "PCIe direct connection, less latency", "More capacity", "Lower cost"], answer: 1 },
    { id: 9, q: "Linux OOM Killer selects based on:", options: ["PID", "oom_score", "Priority", "Newest process"], answer: 1 },
    { id: 10, q: "Futex reduces:", options: ["Memory usage", "System calls by checking in userspace first", "CPU cycles", "Locks needed"], answer: 1 },
    { id: 11, q: "Priority ceiling prevents:", options: ["Deadlock only", "Both deadlock and priority inversion", "Starvation only", "Race conditions"], answer: 1 },
    { id: 12, q: "epoll vs select: epoll is:", options: ["Same O(n)", "O(1) event detection vs O(n) select", "Slower", "Only for files"], answer: 1 },
    { id: 13, q: "Log-structured file system writes:", options: ["In-place", "Sequential log at end", "Random for speed", "Via journal only"], answer: 1 },
    { id: 14, q: "TRIM for SSDs:", options: ["Trims filename", "Informs SSD of deleted blocks for GC", "Reduces partition", "Defragments"], answer: 1 },
    { id: 15, q: "Memory fence instruction:", options: ["Allocates memory", "Prevents reordering of memory operations past barrier", "Frees memory", "Clears cache"], answer: 1 },
    { id: 16, q: "pthread_cond_wait() atomically:", options: ["Locks and waits", "Releases mutex and waits for condition", "Signals threads", "Creates thread"], answer: 1 },
    { id: 17, q: "Transactional Memory provides:", options: ["DB transactions", "Optimistic concurrency for memory regions", "Pessimistic locking", "Message passing"], answer: 1 },
    { id: 18, q: "Linux spinlock is used in:", options: ["User space", "Kernel + interrupt handlers (cannot sleep)", "Only multi-core", "File systems only"], answer: 1 },
    { id: 19, q: "kswapd purpose:", options: ["Kernel scheduling", "Swapping pages to disk when memory low", "File caching", "Network"], answer: 1 },
    { id: 20, q: "fsync() vs fdatasync():", options: ["Same", "fsync=data+metadata, fdatasync=data only", "fdatasync is safer", "No difference"], answer: 1 },
  ]
};

export const ALL_OS_MOCK_TESTS = [OS_MOCK_1, OS_MOCK_2, OS_MOCK_3];

export const OS_CURRICULUM = [
  OS_INTRO_TOPIC,
  OS_MEMORY_TOPIC,
  OS_DEADLOCK_TOPIC,
  OS_FILES_TOPIC,
];