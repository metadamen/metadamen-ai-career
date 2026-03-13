// ─── DSA Curriculum Data ──────────────────────────────────────────────────────

export const ARRAYS_TOPIC = {
  id: "dsa-arrays",
  name: "Arrays & Strings",
  lessons: ["Array Basics", "String Manipulation", "Sliding Window", "Two Pointer Technique"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Arrays: The Foundation",
      body: `🔹 An Array is a collection of elements stored at contiguous memory locations.

📌 Key Properties:
• Fixed size (in most languages)
• O(1) random access by index
• O(n) insertion/deletion in middle
• 0-indexed in C/C++/Java/Python

📌 Essential Operations:
• Traversal: for(int i=0; i<n; i++) → O(n)
• Search (Linear): O(n)   | Search (Binary, sorted): O(log n)
• Insert at end: O(1) amortized  | Insert at position: O(n)
• Delete: O(n) in worst case

📌 Common Patterns:
• Prefix Sum Array: preSum[i] = preSum[i-1] + arr[i]
  → Range sum query in O(1) after O(n) build
• Kadane's Algorithm (max subarray sum):
  maxSoFar = maxEndingHere = arr[0]
  for each element: maxEndingHere = max(arr[i], maxEndingHere + arr[i])
                    maxSoFar = max(maxSoFar, maxEndingHere)

🧠 Interview Tip: Always ask about duplicates, negative numbers, sorted/unsorted before solving!`,
    },
    {
      title: "📘 Lesson 2 – Two Pointers & Sliding Window",
      body: `📌 Two Pointer Technique:
• Use two indices (left, right) to reduce O(n²) → O(n)
• Works well on sorted arrays

Example – Pair with given sum in sorted array:
  left=0, right=n-1
  while(left < right):
    if arr[left]+arr[right] == target → found
    elif sum < target → left++
    else → right--

📌 Sliding Window:
• For subarray/substring problems
• Fixed window: maintain sum/count as window slides
• Variable window: expand right, shrink left when invalid

Fixed Window Example (max sum of k elements):
  windowSum = sum(arr[0..k-1])
  for i in k..n-1:
    windowSum += arr[i] - arr[i-k]
    maxSum = max(maxSum, windowSum)

Variable Window Example (longest substring without repeat):
  Use a Set + left pointer
  Expand right; if duplicate found, shrink from left

🧠 Time: O(n) | Space: O(1) or O(k)

📌 Cheat Notes:
• Subarray problems → Prefix sum or Sliding window
• Pair sum problems → Two pointer (sorted) or Hash map
• Dutch national flag → 3-pointer partition`,
    },
  ],
  questions: [
    { q: "What is the time complexity of accessing an element in an array by index?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
    { q: "Find the maximum subarray sum of [-2,1,-3,4,-1,2,1,-5,4].", options: ["4", "5", "6", "7"], answer: 2 },
    { q: "Two pointer technique works best on:", options: ["Unsorted arrays", "Sorted arrays", "Trees", "Graphs"], answer: 1 },
    { q: "Sliding window is used to solve problems involving:", options: ["Sorting", "Contiguous subarrays", "Tree traversal", "Graph BFS"], answer: 1 },
    { q: "Prefix sum array allows range sum query in:", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Find the second largest element in an array of n elements. Best time complexity?", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], answer: 2 },
        { q: "Array: [1,2,3,4,5]. Rotate right by 2. Result?", options: ["[4,5,1,2,3]", "[3,4,5,1,2]", "[5,4,3,2,1]", "[2,3,4,5,1]"], answer: 0 },
        { q: "What is the space complexity of Kadane's algorithm?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: 1 },
        { q: "Merge two sorted arrays [1,3,5] and [2,4,6]. Time complexity?", options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], answer: 2 },
        { q: "Find the missing number in array [1,2,4,5,6]. n=6.", options: ["2", "3", "4", "5"], answer: 1 },
        { q: "Dutch National Flag problem sorts array of 0s, 1s, 2s in:", options: ["O(n log n)", "O(n²)", "O(n) time O(1) space", "O(n) time O(n) space"], answer: 2 },
        { q: "Longest subarray with sum 0 — best approach?", options: ["Brute force O(n²)", "Prefix sum + hashmap O(n)", "Sorting O(n log n)", "Two pointer O(n)"], answer: 1 },
        { q: "Stock buy/sell max profit (one transaction): arr=[7,1,5,3,6,4]. Max profit?", options: ["4", "5", "6", "7"], answer: 1 },
        { q: "Number of subarrays with product less than k: best complexity?", options: ["O(n²)", "O(n log n)", "O(n)", "O(n³)"], answer: 2 },
        { q: "Array contains n+1 integers in range [1,n]. Find the duplicate without extra space.", options: ["Hash set", "Floyd's cycle detection", "Sort and scan", "Binary search"], answer: 1 },
        { q: "Trapping Rain Water problem time complexity (two pointer)?", options: ["O(n²)", "O(n)", "O(n log n)", "O(1)"], answer: 1 },
        { q: "Maximum product subarray of [-2,3,-4]. Answer?", options: ["12", "24", "6", "-2"], answer: 1 },
        { q: "Spiral order matrix traversal of 3×3 matrix: time complexity?", options: ["O(n)", "O(n²)", "O(n log n)", "O(1)"], answer: 1 },
        { q: "Minimum window substring problem best complexity?", options: ["O(n²)", "O(n)", "O(n log n)", "O(m×n)"], answer: 1 },
        { q: "What does the sliding window approach NOT work for?", options: ["Max sum subarray of size k", "Longest substring without repeat", "Minimum path in graph", "Count anagrams in string"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (FAANG Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "4Sum problem: find all unique quadruplets summing to target. Best complexity?", options: ["O(n²)", "O(n³)", "O(n⁴)", "O(n² log n)"], answer: 1 },
        { q: "Largest rectangle in histogram: O(n) solution uses?", options: ["Divide & conquer", "Stack", "DP", "Greedy"], answer: 1 },
        { q: "Median of two sorted arrays time complexity (optimal)?", options: ["O(n+m)", "O(log(min(n,m)))", "O(log n)", "O(n log n)"], answer: 1 },
        { q: "Subarray sum equals k: count subarrays. Best approach?", options: ["Prefix sum + hashmap", "Sliding window", "Two pointer", "Sorting"], answer: 0 },
        { q: "Jump Game II (min jumps to reach end): optimal approach?", options: ["BFS O(n)", "Greedy O(n)", "DP O(n²)", "DFS O(2^n)"], answer: 1 },
        { q: "Minimum number of platforms needed at a railway station given arrival/departure times?", options: ["Sort + two pointer O(n log n)", "Brute force O(n²)", "Greedy O(n)", "DP O(n²)"], answer: 0 },
        { q: "Find all permutations of an array: time complexity?", options: ["O(n!)", "O(n² × n!)", "O(2^n)", "O(n log n)"], answer: 0 },
        { q: "First missing positive integer in O(n) time O(1) space uses?", options: ["Sorting", "Hash set", "Index as hash (in-place)", "Binary search"], answer: 2 },
        { q: "Given matrix where each row and column is sorted, search for a target: best approach?", options: ["Binary search on each row", "Start from top-right corner", "Flatten and binary search", "BFS"], answer: 1 },
        { q: "Maximum circular subarray sum — approach?", options: ["Kadane's only", "max(Kadane's result, totalSum - min subarray sum)", "Divide and conquer", "Sliding window"], answer: 1 },
      ]
    }
  ]
};

export const LINKED_LIST_TOPIC = {
  id: "dsa-linked-list",
  name: "Linked Lists (Singly, Doubly, Circular)",
  lessons: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Fast & Slow Pointers"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Linked List Fundamentals",
      body: `🔹 A Linked List is a linear data structure where each element (node) contains data and a pointer to the next node.

📌 Types:
• Singly: node → next
• Doubly: prev ← node → next  (O(1) backward traversal)
• Circular: last node → head (no NULL tail)

📌 Time Complexities:
Operation        | Array | Linked List
Access by index  | O(1)  | O(n)
Insert at front  | O(n)  | O(1)
Insert at end    | O(1)  | O(n) [O(1) with tail pointer]
Delete a node    | O(n)  | O(1) [with pointer to prev]
Search           | O(n)  | O(n)

📌 Essential Operations:
• Insert at head: newNode.next = head; head = newNode
• Delete node with value k: traverse, keep prev pointer
• Reverse a list: use prev=NULL, curr=head, next; iterate

📌 Key Patterns:
• Detect cycle: Floyd's Slow & Fast pointer
• Find middle: slow moves 1 step, fast moves 2 steps
• Merge two sorted lists: recursive or iterative

🧠 Interview Tip: Always handle edge cases — empty list, single node, head deletion!`,
    },
    {
      title: "📘 Lesson 2 – Advanced: Floyd's & Circular Lists",
      body: `📌 Floyd's Cycle Detection Algorithm:
• slow = head, fast = head
• Loop: slow = slow.next; fast = fast.next.next
• If slow == fast → CYCLE EXISTS
• To find cycle start:
  Reset slow = head, keep fast at meeting point
  Move both by 1 step → they meet at cycle start

📌 Finding Kth Node from End:
• Two pointer: move fast pointer k steps ahead
• Then move both until fast.next == NULL
• slow.next is the kth node from end

📌 Reverse in Groups of K:
• Reverse k nodes at a time
• Connect reversed groups
• Time: O(n) | Space: O(1)

📌 Circular Linked List:
• Last node.next = head (not NULL)
• Useful for: Round robin scheduling, circular buffer
• Traversal: stop when you reach head again

📌 Doubly Linked List Cheat:
• LRU Cache implementation uses DLL + HashMap
• Insert/delete O(1) because we have prev pointer
• Each node: data | prev | next

🧠 Cheat: When you see "detect loop / cycle" → Think Floyd's
When you see "middle of list" → Think slow/fast pointers`,
    },
  ],
  questions: [
    { q: "Time complexity to insert at the beginning of a singly linked list?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
    { q: "Floyd's cycle detection uses:", options: ["BFS", "Two pointers (slow/fast)", "Stack", "Recursion"], answer: 1 },
    { q: "To find the middle of a linked list efficiently, use:", options: ["Count total nodes first", "Slow and fast pointer", "Reverse and traverse", "Binary search"], answer: 1 },
    { q: "In a doubly linked list, each node has:", options: ["One pointer", "Two pointers (prev and next)", "Three pointers", "No pointers"], answer: 1 },
    { q: "In a circular linked list, the last node points to:", options: ["NULL", "Previous node", "Head node", "Tail node"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Reverse a singly linked list. Time complexity?", options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], answer: 2 },
        { q: "Delete the Nth node from the end of a list (one pass). Approach?", options: ["Two pointer with N gap", "Count total then traverse", "Reverse the list", "Use a stack"], answer: 0 },
        { q: "Merge two sorted linked lists. Time complexity?", options: ["O(n²)", "O(n log n)", "O(n+m)", "O(n×m)"], answer: 2 },
        { q: "A linked list has a cycle. The cycle starts 3 nodes from head. Floyd's algorithm: where do slow and fast first meet?", options: ["At head", "At cycle start", "Somewhere inside cycle", "At tail"], answer: 2 },
        { q: "Add two numbers represented as linked lists (digits in reverse). Time complexity?", options: ["O(1)", "O(n+m)", "O(n²)", "O(n log n)"], answer: 1 },
        { q: "Check if a linked list is a palindrome. Optimal space complexity?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
        { q: "Flatten a multilevel doubly linked list. Approach?", options: ["DFS with stack", "BFS", "Sort and rebuild", "Hash map"], answer: 0 },
        { q: "Copy a linked list with random pointers in O(n) time O(1) extra space uses?", options: ["Hash map approach", "Interweaving original and clone nodes", "Sorting", "BFS"], answer: 1 },
        { q: "Find the intersection point of two linked lists. Best approach?", options: ["Hash all nodes of list1", "Two pointer: difference in lengths", "Sort both lists", "Brute force O(n×m)"], answer: 1 },
        { q: "Sort a linked list. Best algorithm for linked list?", options: ["Quick sort", "Bubble sort", "Merge sort", "Heap sort"], answer: 2 },
        { q: "LRU Cache is best implemented using:", options: ["Array + Binary search", "Doubly LL + HashMap", "Stack", "Queue"], answer: 1 },
        { q: "Rotate a linked list to the right by k places. Time?", options: ["O(n)", "O(n²)", "O(k)", "O(n log n)"], answer: 0 },
        { q: "Reverse nodes in k-group. If remaining nodes < k, they are:", options: ["Reversed", "Deleted", "Left as is", "Set to NULL"], answer: 2 },
        { q: "Doubly linked list vs Singly linked list: what extra can DLL do?", options: ["Faster search", "O(1) backward traversal & deletion", "Less memory", "Cycle detection"], answer: 1 },
        { q: "Split a circular linked list into two halves. Key step?", options: ["Find middle using slow/fast pointer", "Count nodes first", "Reverse the list", "Sort it first"], answer: 0 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (FAANG Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Design a data structure that supports get(key) and put(key,value) in O(1): LRU Cache. Data structures needed?", options: ["Queue + Array", "Doubly LL + HashMap", "BST + Stack", "Trie + Queue"], answer: 1 },
        { q: "Reverse a linked list in groups of K. Time & space?", options: ["O(n) time O(k) space", "O(n) time O(1) space", "O(n²) time O(1) space", "O(n log n) time O(n) space"], answer: 0 },
        { q: "Find the starting node of the cycle in a linked list (after Floyd's detection)?", options: ["Reset one pointer to head, move both by 1", "Move fast pointer back to meeting point", "Count cycle length then restart", "Use DFS"], answer: 0 },
        { q: "Merge k sorted linked lists. Optimal approach?", options: ["Merge two at a time sequentially", "Min-heap/priority queue", "Merge sort style divide & conquer", "Both B and C are O(n log k)"], answer: 3 },
        { q: "Reorder list: L0→L1→…→Ln-1→Ln to L0→Ln→L1→Ln-1→…. Steps?", options: ["Find mid, reverse second half, merge", "Sort list", "Use a stack for second half", "A and C work"], answer: 3 },
        { q: "Design browser history using doubly linked list. Operations visit/back/forward all in:", options: ["O(log n)", "O(n)", "O(1)", "O(n²)"], answer: 2 },
        { q: "Clone a linked list with next and random pointers in O(n) time O(1) space?", options: ["HashMap approach", "Interweave: insert clones between original nodes", "Recursive approach", "Not possible in O(1) space"], answer: 1 },
        { q: "Odd-Even linked list: group odd-indexed then even-indexed nodes. Time & Space?", options: ["O(n) time O(n) space", "O(n) time O(1) space", "O(n²) time O(1) space", "O(n log n) time O(1) space"], answer: 1 },
        { q: "Linked list cycle: if cycle length is C and detection happens at step S, what is the minimum number of steps to find the cycle start?", options: ["S", "C", "S mod C", "2S"], answer: 2 },
        { q: "Design a skip list. Average time complexity for search?", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], answer: 1 },
      ]
    }
  ]
};

export const STACK_QUEUE_TOPIC = {
  id: "dsa-stack-queue",
  name: "Stacks & Queues",
  lessons: ["Stack Operations & Applications", "Queue & Deque", "Monotonic Stack", "Stack using Queue & vice versa"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Stack: LIFO Superpower",
      body: `🔹 Stack = Last In, First Out (LIFO)

📌 Core Operations: All O(1)
• push(x) – add to top
• pop()   – remove from top
• peek()/top() – view top without removing
• isEmpty() – check if empty

📌 Classic Applications:
• Balanced parentheses: push '(' ; on ')' pop and match
• Next Greater Element: use monotonic decreasing stack
• Evaluate postfix expressions
• Undo operations in editors
• Function call stack (recursion)
• Backtracking problems

📌 Monotonic Stack Pattern (Next Greater Element):
  stack = [], result = [-1]*n
  for i from n-1 to 0:
    while stack not empty and stack.top() <= arr[i]: pop
    result[i] = stack.top() if not empty else -1
    push arr[i]
  → Time O(n), Space O(n)

📌 Largest Rectangle in Histogram → Monotonic Stack
  Keep increasing stack; pop when smaller found
  Area = height × (right - left - 1)

🧠 Cheat: Whenever you need to "look back" at recent elements → STACK`,
    },
    {
      title: "📘 Lesson 2 – Queue, Deque & Special Queues",
      body: `🔹 Queue = First In, First Out (FIFO)

📌 Core Operations: All O(1)
• enqueue(x) / offer(x) – add to rear
• dequeue() / poll()     – remove from front
• peek() – view front
• isEmpty()

📌 Types of Queues:
• Simple Queue: FIFO
• Circular Queue: rear wraps to front (avoids wasted space)
• Priority Queue (Heap): dequeue by priority, not arrival
• Deque (Double-ended): insert/delete from both ends

📌 Queue Applications:
• BFS (Breadth First Search) – most important!
• Level-order tree traversal
• Sliding window maximum (use Deque)
• CPU scheduling

📌 Sliding Window Maximum using Deque:
  For each element: remove from back if < current
  Remove from front if outside window
  Front = current window maximum
  → Time O(n), Space O(k)

📌 Stack using 2 Queues:
  push: enqueue to Q1
  pop: move all Q1 to Q2 (except last), return last, swap Q1/Q2

📌 Queue using 2 Stacks:
  push: always to stack1
  pop: if stack2 empty → pop all from stack1 to stack2, then pop stack2
  → Amortized O(1) per operation

🧠 Cheat: BFS → Queue | DFS → Stack | Sliding window max → Deque`,
    },
  ],
  questions: [
    { q: "Stack follows which principle?", options: ["FIFO", "LIFO", "Random Access", "Priority"], answer: 1 },
    { q: "Queue follows which principle?", options: ["LIFO", "FIFO", "Priority", "Random"], answer: 1 },
    { q: "Which data structure is used in BFS traversal?", options: ["Stack", "Queue", "Heap", "Array"], answer: 1 },
    { q: "Monotonic stack is used to find:", options: ["Sorted array", "Next greater element", "Shortest path", "Cycle in graph"], answer: 1 },
    { q: "Sliding window maximum problem is solved optimally using:", options: ["Stack", "Sorted array", "Deque", "Priority queue"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Evaluate postfix expression: 2 3 + 4 *. Result?", options: ["14", "20", "24", "10"], answer: 1 },
        { q: "Check balanced parentheses: '{[()]}'. Is it balanced?", options: ["Yes", "No", "Partially", "Invalid input"], answer: 0 },
        { q: "Implement stack using a single queue. Push is O(n) or pop is O(n)?", options: ["Push is O(n)", "Pop is O(n)", "Both O(n)", "Both O(1)"], answer: 0 },
        { q: "Min Stack: get minimum in O(1). Uses:", options: ["Extra min-tracking variable only", "Auxiliary stack storing minimums", "Sorted list", "Heap"], answer: 1 },
        { q: "Next Greater Element for [4,5,2,10,8]. For index 0 (value 4)?", options: ["10", "5", "2", "-1"], answer: 1 },
        { q: "Stock span problem is solved using:", options: ["Brute force O(n²)", "Stack in O(n)", "Sorting", "DP"], answer: 1 },
        { q: "Largest rectangle in histogram [2,1,5,6,2,3]. Max area?", options: ["8", "10", "12", "6"], answer: 1 },
        { q: "Number of NGE (Next Greater Elements) to the right of last element?", options: ["1", "0 (it has none)", "-1", "n"], answer: 1 },
        { q: "Circular queue solves which problem of simple queue?", options: ["Overflow always", "Wasted space at front after dequeues", "LIFO order", "Priority"], answer: 1 },
        { q: "Deque allows insertion and deletion at:", options: ["Front only", "Rear only", "Both front and rear", "Middle only"], answer: 2 },
        { q: "Celebrity problem (n people, find person everyone knows but knows nobody): solved using:", options: ["Two stacks", "Stack with elimination O(n)", "Queue", "BFS"], answer: 1 },
        { q: "Valid parentheses with * (wildcard). Approach?", options: ["Stack for ( and *", "Two stacks: one for (, one for *", "DP only", "Greedy only"], answer: 1 },
        { q: "Implement a queue with max operation in O(1). Use:", options: ["Stack + Heap", "Deque as monotonic queue", "Sorted array", "BST"], answer: 1 },
        { q: "The time complexity of all basic deque operations?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
        { q: "Reverse first k elements of a queue. Space complexity?", options: ["O(n)", "O(k)", "O(1)", "O(n²)"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (FAANG Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Design a stack that supports push, pop, top and retrieving min in O(1). Space?", options: ["O(1)", "O(n) extra", "O(log n)", "O(n²)"], answer: 1 },
        { q: "Trapping rain water using stack approach. Time & Space?", options: ["O(n) time O(n) space", "O(n) time O(1) space", "O(n²) time O(1) space", "O(n log n) time O(n) space"], answer: 0 },
        { q: "Maximum of all subarrays of size k using deque. Time complexity?", options: ["O(n²)", "O(n log n)", "O(n)", "O(k log n)"], answer: 2 },
        { q: "Design a hit counter that counts hits in last 5 minutes. Efficient approach?", options: ["Array of 300 buckets (circular)", "Queue storing timestamps", "Stack", "Both A and B work, A is more space-efficient"], answer: 3 },
        { q: "Sum of subarray minimums: brute O(n²). Optimal approach?", options: ["Monotonic stack O(n)", "Prefix sum O(n)", "Divide & conquer O(n log n)", "DP O(n²)"], answer: 0 },
        { q: "Maximal rectangle in binary matrix. Reduce to which problem?", options: ["Matrix DP", "Largest rectangle in histogram", "BFS flood fill", "Sliding window"], answer: 1 },
        { q: "132 Pattern detection in array: optimal solution uses?", options: ["Brute force O(n³)", "Two pointer O(n)", "Monotonic stack O(n)", "Sorting O(n log n)"], answer: 2 },
        { q: "Decode string: 3[a2[bc]] → 'abcabcabcabc'? Use?", options: ["Queue", "Stack (for count and string)", "Recursion only", "DP"], answer: 1 },
        { q: "Remove k digits to get smallest number. Approach?", options: ["Sort and pick", "Greedy with monotonic stack", "DP", "BFS"], answer: 1 },
        { q: "Online stock span: number of consecutive days price was ≤ today's price. Best data structure?", options: ["Queue", "Stack of (price, span) pairs", "Heap", "Array"], answer: 1 },
      ]
    }
  ]
};

export const TREES_TOPIC = {
  id: "dsa-trees",
  name: "Binary Trees & Binary Search Trees",
  lessons: ["Binary Tree Basics", "Tree Traversals", "BST Operations", "AVL & Balanced Trees"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Binary Trees: Complete Guide",
      body: `🔹 Binary Tree: Each node has at most 2 children (left, right).

📌 Key Terminology:
• Root: Top node (no parent)
• Leaf: Node with no children
• Height: Longest path from root to leaf
• Depth: Distance from root to node
• Full BT: Every node has 0 or 2 children
• Complete BT: All levels filled except last (filled left to right)
• Perfect BT: All leaves at same level, all internal nodes have 2 children
• Balanced BT: |height(left) - height(right)| ≤ 1 for every node

📌 Tree Traversals:
Inorder   (L → Root → R): gives SORTED order in BST
Preorder  (Root → L → R): used in tree serialization
Postorder (L → R → Root): used in deletion, expression trees
Level-order (BFS): use a queue, level by level

📌 Properties:
• Max nodes at level i = 2^i
• Max nodes in height h tree = 2^(h+1) - 1
• Min height of n-node tree = ⌊log₂(n)⌋
• Inorder successor of node = leftmost node in right subtree

🧠 Interview Tip: For any tree problem, first think: Can I solve this recursively?`,
    },
    {
      title: "📘 Lesson 2 – BST: Operations & Interview Patterns",
      body: `🔹 BST Property: Left < Root < Right (at every node)

📌 BST Operations:
• Search: Compare and go left/right → O(log n) avg, O(n) worst
• Insert: Like search, insert at correct position → O(log n) avg
• Delete:
  Case 1 – Leaf node: just remove
  Case 2 – One child: replace with child
  Case 3 – Two children: replace with inorder successor (or predecessor), then delete successor

📌 BST vs Array vs Heap:
              BST      Sorted Array  Heap
Search       O(log n)  O(log n)     O(n)
Insert       O(log n)  O(n)         O(log n)
Delete       O(log n)  O(n)         O(log n)
Find Min/Max O(log n)  O(1)         O(1)/O(log n)

📌 Common Interview Patterns:
• Lowest Common Ancestor (LCA): 
  In BST: if both < root → go left; if both > root → go right; else root is LCA
• Validate BST: pass min/max bounds down recursively
• Kth Smallest: Inorder traversal, count nodes
• Convert BST to sorted DLL: Morris traversal or inorder with threading

📌 Self-Balancing BSTs:
• AVL Tree: Height difference ≤ 1, rotations on insert/delete
• Red-Black Tree: Used in most language libraries (Java TreeMap, C++ std::map)
• Both guarantee O(log n) for all operations

🧠 Cheat: BST Inorder = Sorted | LCA in BST = use BST property
Validate BST = range check (not just parent check!)`,
    },
  ],
  questions: [
    { q: "Inorder traversal of a BST gives elements in:", options: ["Random order", "Reverse sorted order", "Sorted order", "Level order"], answer: 2 },
    { q: "Height of a complete binary tree with n nodes?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], answer: 2 },
    { q: "For deletion in BST when node has two children, we replace it with:", options: ["Left child", "Right child", "Inorder successor or predecessor", "Any leaf"], answer: 2 },
    { q: "Which traversal is used to serialize a binary tree?", options: ["Inorder", "Postorder", "Preorder", "Level-order"], answer: 2 },
    { q: "AVL tree maintains balance by keeping height difference:", options: ["Exactly 0", "≤ 1", "≤ 2", "Any value"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Find the height (max depth) of a binary tree. Approach?", options: ["BFS O(n)", "DFS recursion O(n)", "Iterative DFS O(n)", "All three work, DFS is simplest"], answer: 3 },
        { q: "Level-order traversal uses which data structure?", options: ["Stack", "Queue", "Heap", "Array"], answer: 1 },
        { q: "Check if a binary tree is symmetric. Approach?", options: ["Compare left and right subtrees recursively", "Inorder and check palindrome", "BFS level by level", "A and C both work"], answer: 3 },
        { q: "Find LCA in a Binary Tree (not BST). Time complexity?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], answer: 0 },
        { q: "Convert sorted array to balanced BST. Middle element becomes:", options: ["Leaf", "Root of each subtree", "Right child", "Left child"], answer: 1 },
        { q: "Diameter of binary tree (longest path between any two nodes). Time?", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], answer: 2 },
        { q: "Count nodes in a complete binary tree: optimal beyond O(n)?", options: ["Not possible", "O(log²n) using binary search on last level", "O(n log n)", "O(1)"], answer: 1 },
        { q: "Inorder of BST is [1,2,3,4,5]. The root must have value:", options: ["1", "5", "3 (any middle element)", "2"], answer: 2 },
        { q: "Floor in BST (largest value ≤ key). Time?", options: ["O(n)", "O(log n) avg", "O(n²)", "O(1)"], answer: 1 },
        { q: "Path sum: does root-to-leaf path sum equal target? Approach?", options: ["BFS", "DFS subtracting from target", "DP", "BFS and DFS both work"], answer: 3 },
        { q: "Zigzag level order traversal uses:", options: ["One queue", "One stack", "Queue + direction flag", "Two stacks"], answer: 3 },
        { q: "Right view of binary tree: last node at each level. Use?", options: ["Preorder with level tracking", "BFS, take last element of each level", "Postorder", "B works best"], answer: 3 },
        { q: "Recover BST: exactly two nodes are swapped. Fix it in O(1) space. Use?", options: ["Sort inorder array", "Morris traversal inorder", "DFS with extra array", "Both B works in O(1) space"], answer: 1 },
        { q: "All paths from root to leaf in a binary tree: time complexity?", options: ["O(n)", "O(n log n)", "O(n²)", "O(2^n)"], answer: 0 },
        { q: "Merge two binary trees. Time complexity?", options: ["O(n+m)", "O(n×m)", "O(n)", "O(log n)"], answer: 0 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (FAANG Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Serialize and deserialize a binary tree. Approach?", options: ["Preorder with NULL markers", "Level-order BFS", "Inorder only (not sufficient)", "Both A and B work"], answer: 3 },
        { q: "Construct binary tree from preorder and inorder traversals. Time?", options: ["O(n²) naive", "O(n) with hashmap for inorder indices", "O(n log n)", "O(log n)"], answer: 1 },
        { q: "Binary Tree Maximum Path Sum (path doesn't need to go through root). Approach?", options: ["BFS", "DP on tree (post-order DFS)", "Inorder traversal", "Greedy"], answer: 1 },
        { q: "Count of structurally unique BSTs with n nodes = Catalan number. Formula?", options: ["2^n", "n!", "C(n) = sum of C(i-1)*C(n-i)", "n²"], answer: 2 },
        { q: "Morris Traversal achieves inorder in O(n) time and what space?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
        { q: "Verify preorder sequence is a valid BST serialization. Approach?", options: ["Reconstruct and verify", "Stack-based single pass O(n)", "Sort and compare", "Hash set"], answer: 1 },
        { q: "Kth ancestor of a node in a binary tree. Optimal approach?", options: ["Naive DFS O(n) per query", "Binary lifting: O(n log n) preprocess, O(log n) per query", "BFS level tracking", "Inorder counting"], answer: 1 },
        { q: "Flatten binary tree to linked list (in-place, preorder). Time & Space?", options: ["O(n) time O(n) space", "O(n) time O(1) space (Morris-like)", "O(n log n) time O(1) space", "O(n²) time O(1) space"], answer: 1 },
        { q: "Given BST, find k pairs with smallest sum. Optimal?", options: ["Get all nodes O(n) + sort pairs O(n² log n)", "Two iterators (one asc, one desc) + min heap O(k log k)", "BFS O(n)", "Inorder + two pointer O(n)"], answer: 1 },
        { q: "Centroid decomposition of a tree is used for:", options: ["Shortest paths", "Efficiently answering path queries", "Tree balancing", "Cycle detection"], answer: 1 },
      ]
    }
  ]
};

export const GRAPHS_TOPIC = {
  id: "dsa-graphs",
  name: "Graphs (BFS, DFS, Shortest Path)",
  lessons: ["Graph Representation", "BFS & DFS", "Shortest Path Algorithms", "Topological Sort & Cycle Detection"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Graph Fundamentals & Traversal",
      body: `🔹 Graph G = (V, E): Set of Vertices and Edges

📌 Types:
• Directed (Digraph): edges have direction
• Undirected: edges go both ways
• Weighted: edges have costs
• Unweighted: all edges equal
• DAG: Directed Acyclic Graph

📌 Representations:
• Adjacency Matrix: O(V²) space, O(1) edge check
• Adjacency List: O(V+E) space, O(degree) edge check ← PREFERRED

📌 BFS (Breadth First Search):
  Use a queue, visited array
  Process level by level
  → Shortest path in unweighted graph!
  Time: O(V+E)  |  Space: O(V)

📌 DFS (Depth First Search):
  Use stack (or recursion)
  Go as deep as possible, then backtrack
  → Cycle detection, connected components, topological sort
  Time: O(V+E)  |  Space: O(V)

📌 Applications:
  BFS: Shortest path (unweighted), bipartite check, level-order
  DFS: Cycle detection, topological sort, SCC, flood fill

🧠 Cheat:
• Shortest path unweighted → BFS
• Shortest path weighted positive → Dijkstra
• Shortest path with negative weights → Bellman-Ford
• All pairs shortest path → Floyd-Warshall`,
    },
    {
      title: "📘 Lesson 2 – Shortest Path & Advanced Algorithms",
      body: `📌 Dijkstra's Algorithm (Single Source, Non-negative weights):
  Use a min-heap (priority queue)
  dist[src] = 0, all others = ∞
  Relax edges: if dist[u] + w < dist[v] → update
  Time: O((V+E) log V)  with binary heap

📌 Bellman-Ford (Negative weights allowed):
  Relax ALL edges V-1 times
  If still relaxing on Vth iteration → negative cycle!
  Time: O(V × E)

📌 Floyd-Warshall (All pairs shortest path):
  dp[i][j][k] = shortest from i to j using vertices 0..k
  Time: O(V³)  |  Space: O(V²)

📌 Topological Sort (DAG only):
  Method 1: DFS → push to stack after all neighbors visited
  Method 2: Kahn's Algorithm (BFS with indegrees)
    → Also detects cycle: if output < V nodes → cycle exists

📌 Cycle Detection:
  Undirected: DFS with parent tracking OR Union-Find
  Directed: DFS with color (white/gray/black)

📌 Minimum Spanning Tree:
  Kruskal: Sort edges by weight, add if no cycle (Union-Find) → O(E log E)
  Prim: Greedy, grow tree from source using min-heap → O(E log V)

📌 Union-Find (Disjoint Set Union):
  find(x): with path compression → O(α(n)) ≈ O(1)
  union(x,y): by rank → O(α(n)) ≈ O(1)
  Used in: Kruskal's MST, Cycle detection, Number of connected components

🧠 Cheat: Topological sort only works on DAGs!
Network flow → Ford-Fulkerson | Islands problem → DFS/BFS flood fill`,
    },
  ],
  questions: [
    { q: "BFS uses which data structure?", options: ["Stack", "Queue", "Heap", "Tree"], answer: 1 },
    { q: "Shortest path in an unweighted graph is found using:", options: ["DFS", "Dijkstra", "BFS", "Bellman-Ford"], answer: 2 },
    { q: "Dijkstra's algorithm fails when graph has:", options: ["Cycles", "Negative weight edges", "Disconnected components", "Large V"], answer: 1 },
    { q: "Topological sort is applicable to:", options: ["All graphs", "Undirected graphs only", "DAGs only", "Trees only"], answer: 2 },
    { q: "Kruskal's MST algorithm uses which data structure for cycle detection?", options: ["Stack", "Queue", "Union-Find", "Min-Heap"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Number of islands (grid of 0s and 1s): approach?", options: ["BFS/DFS flood fill O(n×m)", "Sorting", "DP", "Union-Find (also valid)"], answer: 0 },
        { q: "Detect cycle in undirected graph using DFS. What extra do you track?", options: ["Visited array only", "Visited + parent node", "Stack of nodes", "Distance array"], answer: 1 },
        { q: "Bipartite graph check: can you 2-color with no adjacent same color? Algorithm?", options: ["DFS only", "BFS only", "BFS or DFS with color array", "Dijkstra"], answer: 2 },
        { q: "In Kahn's topological sort, what does it mean if output size < V?", options: ["Graph is a tree", "Graph has a cycle", "Graph is disconnected", "All edges are processed"], answer: 1 },
        { q: "Shortest path in weighted graph (positive weights). Algorithm?", options: ["BFS", "DFS", "Dijkstra", "Floyd-Warshall"], answer: 2 },
        { q: "Find all connected components in an undirected graph. Time?", options: ["O(V)", "O(E)", "O(V+E)", "O(V×E)"], answer: 2 },
        { q: "Word Ladder problem (transform word to word, one char at a time). Best approach?", options: ["DFS", "BFS (shortest transformation)", "DP", "Greedy"], answer: 1 },
        { q: "Graph coloring minimum colors for a cycle of odd length?", options: ["1", "2", "3", "4"], answer: 2 },
        { q: "Find bridges in a graph (Tarjan's algorithm). Time?", options: ["O(V²)", "O(V+E)", "O(E log V)", "O(V log V)"], answer: 1 },
        { q: "Dijkstra on a graph with V=5, E=7. Number of priority queue operations (max)?", options: ["5", "7", "12", "35"], answer: 2 },
        { q: "Alien Dictionary problem: determine order of characters from sorted word list. Approach?", options: ["BFS only", "Topological sort on directed graph", "Sorting", "DFS only"], answer: 1 },
        { q: "Minimum cost to connect all cities (MST). Algorithm?", options: ["BFS", "Dijkstra", "Prim or Kruskal", "Bellman-Ford"], answer: 2 },
        { q: "Course schedule: can you finish all courses given prerequisites? Problem type?", options: ["BFS only", "Cycle detection in directed graph", "MST", "Shortest path"], answer: 1 },
        { q: "Flood fill algorithm time complexity for n×m grid?", options: ["O(n+m)", "O(n×m)", "O((n×m) log(n×m))", "O(n² × m²)"], answer: 1 },
        { q: "Pacific Atlantic Water Flow problem on matrix. Approach?", options: ["BFS from all ocean borders inward", "DFS from each cell", "BFS from borders, find intersection", "DP"], answer: 2 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (FAANG Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Strongly Connected Components (SCC) algorithms?", options: ["Kosaraju's (2 DFS)", "Tarjan's (1 DFS)", "Both work in O(V+E)", "A and B"], answer: 3 },
        { q: "Dijkstra with Fibonacci heap time complexity?", options: ["O((V+E) log V)", "O(V log V + E)", "O(V² log V)", "O(E log E)"], answer: 1 },
        { q: "Network flow max-flow. Ford-Fulkerson time complexity?", options: ["O(V×E²)", "O(V×E×max_flow)", "O(E × max_flow)", "O(V² × E)"], answer: 2 },
        { q: "Critical connections in a network (bridges). Tarjan's bridge finding. Time?", options: ["O(V²)", "O(V+E)", "O(E log V)", "O(V log V)"], answer: 1 },
        { q: "Traveling Salesman Problem (TSP) exact solution using DP (Held-Karp)?", options: ["O(n!)", "O(2^n × n²)", "O(n³)", "O(n² log n)"], answer: 1 },
        { q: "Minimum spanning arborescence (directed MST). Algorithm?", options: ["Kruskal's", "Prim's", "Edmonds' algorithm (Chu-Liu)", "Dijkstra"], answer: 2 },
        { q: "Graph isomorphism general case complexity?", options: ["P (polynomial)", "NP-complete (not proven)", "NP-intermediate (suspected)", "O(n log n)"], answer: 2 },
        { q: "Shortest path with at most k edges. Algorithm?", options: ["Dijkstra", "Bellman-Ford modified", "BFS with state (node, edges_used)", "Both B and C work"], answer: 3 },
        { q: "Minimum vertex cover in bipartite graph equals (König's theorem)?", options: ["Maximum independent set", "Maximum matching", "Total vertices / 2", "Minimum spanning tree"], answer: 1 },
        { q: "Count of distinct paths in a DAG from source to destination?", options: ["BFS", "DFS with memoization (DP on DAG)", "Greedy", "Union-Find"], answer: 1 },
      ]
    }
  ]
};

export const SORTING_TOPIC = {
  id: "dsa-sorting",
  name: "Sorting & Searching Algorithms",
  lessons: ["Basic Sorts", "Efficient Sorts", "Binary Search Patterns", "Search in Rotated/Matrix"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Sorting Algorithms Cheat Sheet",
      body: `📌 Sorting Algorithm Complexity Table:

Algorithm      | Time Best  | Time Avg   | Time Worst | Space  | Stable?
Bubble Sort    | O(n)       | O(n²)      | O(n²)      | O(1)   | Yes
Selection Sort | O(n²)      | O(n²)      | O(n²)      | O(1)   | No
Insertion Sort | O(n)       | O(n²)      | O(n²)      | O(1)   | Yes
Merge Sort     | O(n log n) | O(n log n) | O(n log n) | O(n)   | Yes
Quick Sort     | O(n log n) | O(n log n) | O(n²)      | O(log n)| No
Heap Sort      | O(n log n) | O(n log n) | O(n log n) | O(1)   | No
Counting Sort  | O(n+k)     | O(n+k)     | O(n+k)     | O(k)   | Yes
Radix Sort     | O(nk)      | O(nk)      | O(nk)      | O(n+k) | Yes

📌 When to Use What?
• Small n (< 20): Insertion sort (low overhead)
• Random data: Quick sort (best cache performance)
• Guaranteed O(n log n): Merge sort or Heap sort
• Stability needed: Merge sort
• Limited range integers: Counting sort
• Nearly sorted: Insertion sort O(n)

📌 Quick Sort Partition (Lomuto):
  pivot = arr[high]; i = low-1
  for j=low to high-1: if arr[j] ≤ pivot → i++, swap(i,j)
  swap(i+1, high)
  return i+1

🧠 Cheat: Java Arrays.sort uses Dual-Pivot Quicksort (primitives) & Timsort (objects)`,
    },
    {
      title: "📘 Lesson 2 – Binary Search: The Master Pattern",
      body: `📌 Binary Search Template:
  low=0, high=n-1
  while(low <= high):
    mid = low + (high-low)/2  ← avoid overflow!
    if arr[mid] == target: return mid
    elif arr[mid] < target: low = mid+1
    else: high = mid-1
  return -1
  Time: O(log n)

📌 Binary Search Variants:
• First occurrence of target:
  if arr[mid]==target: result=mid; high=mid-1 (keep searching left)
• Last occurrence:
  if arr[mid]==target: result=mid; low=mid+1 (keep searching right)
• First element ≥ target (lower_bound): high = mid when arr[mid] >= target
• First element > target (upper_bound): high = mid when arr[mid] > target

📌 Search in Rotated Sorted Array:
  Find which half is sorted:
  if arr[low] ≤ arr[mid]: left half sorted
    if target in [arr[low], arr[mid]]: high=mid-1
    else: low=mid+1
  else: right half sorted
    if target in (arr[mid], arr[high]]: low=mid+1
    else: high=mid-1

📌 Binary Search on Answer Pattern:
  "Find minimum X such that condition(X) is true"
  → Binary search on the answer space!
  Example: Allocate books, Aggressive cows, Capacity to ship packages

📌 Search in 2D Matrix (sorted rows and cols):
  Start at top-right: if target < mat[r][c] → c--; elif > → r++
  Time: O(m+n)

🧠 Cheat: Whenever you see "find minimum/maximum satisfying some monotonic condition" → Binary Search on Answer!`,
    },
  ],
  questions: [
    { q: "Which sorting algorithm is stable AND has O(n log n) guaranteed?", options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"], answer: 2 },
    { q: "Binary search time complexity?", options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"], answer: 2 },
    { q: "Quick sort worst case occurs when:", options: ["Array is random", "Array is sorted or reverse sorted", "Array has all equal elements", "Both B and C"], answer: 3 },
    { q: "Counting sort works best when:", options: ["Elements are large", "Elements are floats", "Range of elements (k) is small compared to n", "Elements are strings"], answer: 2 },
    { q: "Search in rotated sorted array time complexity?", options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Find first and last position of element in sorted array. Time?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], answer: 1 },
        { q: "kth largest element in unsorted array. Best average case?", options: ["Sort: O(n log n)", "QuickSelect: O(n) average", "Min-heap: O(n log k)", "B is best average"], answer: 1 },
        { q: "Merge intervals [[1,3],[2,6],[8,10],[15,18]]. Result?", options: ["[[1,6],[8,10],[15,18]]", "[[1,10],[15,18]]", "[[1,18]]", "No merge needed"], answer: 0 },
        { q: "Find square root of n (integer part) without sqrt(). Use?", options: ["Linear search O(n)", "Binary search on [1,n] O(log n)", "Newton's method", "B or C"], answer: 3 },
        { q: "Count inversions in array [2,4,1,3,5]. Answer?", options: ["2", "3", "4", "5"], answer: 1 },
        { q: "Pancake sorting: minimum flips to sort [3,2,4,1]?", options: ["2", "4", "6", "8"], answer: 1 },
        { q: "Three way partition (Dutch National Flag) with pivot? Time & Space?", options: ["O(n log n) O(1)", "O(n) O(n)", "O(n) O(1)", "O(n²) O(1)"], answer: 2 },
        { q: "Minimum number of swaps to sort an array. Approach?", options: ["Bubble sort count", "Cycle detection in permutation", "Selection sort count", "Merge sort count"], answer: 1 },
        { q: "Aggressive cows problem (place cows with maximum minimum distance). Approach?", options: ["Greedy O(n log n)", "Binary search on answer + greedy check O(n log n)", "DP O(n²)", "BFS O(V+E)"], answer: 1 },
        { q: "Search a 2D matrix where each row is sorted and first element of each row > last element of previous row. Time?", options: ["O(n+m)", "O(n log m) or O(log(n×m))", "O(n×m)", "O(log n + log m)"], answer: 1 },
        { q: "Find peak element in array (element greater than neighbors). Use?", options: ["Linear scan O(n)", "Binary search O(log n)", "Sort O(n log n)", "Hash map"], answer: 1 },
        { q: "Relative sort array: sort arr1 based on order of arr2. Time?", options: ["O(n log n)", "O(n + m) with count map", "O(n × m)", "O(n²)"], answer: 1 },
        { q: "Sort array by frequency (most frequent first, ties by value ascending). Best?", options: ["Custom comparator + sort O(n log n)", "Count map + sort O(n log n)", "Bucket sort O(n)", "B is clean and O(n log n)"], answer: 3 },
        { q: "Heap sort builds initial heap using:", options: ["Inserting one by one: O(n log n)", "Heapify from bottom: O(n)", "BFS: O(n log n)", "DFS: O(n)"], answer: 1 },
        { q: "Divide array into k subarrays with minimum maximum sum. Approach?", options: ["Greedy", "Binary search on answer", "DP O(n×k)", "B and C both work"], answer: 3 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (FAANG Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Find median of two sorted arrays in O(log(min(n,m))). Uses?", options: ["Binary search on smaller array", "Merge O(n+m)", "Sort combined array", "Heap"], answer: 0 },
        { q: "Count smaller numbers after self for each element. Best approach?", options: ["Brute force O(n²)", "Merge sort with counting O(n log n)", "BST/BIT O(n log n)", "B and C both work"], answer: 3 },
        { q: "Largest number formed from array [3,30,34,5,9]. Sort by?", options: ["Numeric descending", "Custom: compare ab vs ba as strings", "Length of string", "First digit descending"], answer: 1 },
        { q: "External merge sort is used when?", options: ["Data fits in RAM", "Data doesn't fit in RAM (disk-based sorting)", "Data is nearly sorted", "Data has small range"], answer: 1 },
        { q: "Maximum gap between successive elements after sorting. O(n) algorithm?", options: ["Sort and scan O(n log n)", "Bucket/Radix sort: O(n) time O(n) space", "Counting sort", "B works optimally"], answer: 1 },
        { q: "Burst balloons DP problem. Optimal substructure: choose which balloon to burst LAST in range. Complexity?", options: ["O(n²)", "O(n³)", "O(2^n)", "O(n log n)"], answer: 1 },
        { q: "Patience sorting is related to which classic CS problem?", options: ["Maximum subarray", "Longest increasing subsequence", "Coin change", "Knapsack"], answer: 1 },
        { q: "Order statistics tree supports which operation in O(log n)?", options: ["Only search", "Find kth smallest and rank of element", "Sort", "All hash map operations"], answer: 1 },
        { q: "Tile problem: arrange k types of tiles in n positions with constraints. Usually solved by?", options: ["Sorting", "DP + combinatorics", "Greedy", "Graph coloring"], answer: 1 },
        { q: "Tim sort (Python's sort) combines which two algorithms?", options: ["Quick sort + Heap sort", "Insertion sort + Merge sort", "Bubble sort + Merge sort", "Radix sort + Counting sort"], answer: 1 },
      ]
    }
  ]
};

export const DP_TOPIC = {
  id: "dsa-dp",
  name: "Dynamic Programming",
  lessons: ["Memoization vs Tabulation", "Classic DP Problems", "DP on Strings", "DP on Trees & Grids"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – DP: The Golden Framework",
      body: `🔹 Dynamic Programming = Memoization (top-down) OR Tabulation (bottom-up)

📌 When to use DP?
• Optimal substructure: Optimal solution uses optimal solutions of subproblems
• Overlapping subproblems: Same subproblem solved multiple times

📌 DP Framework (4 Steps):
1. Define the state: dp[i] means "answer for subproblem of size i"
2. Write the recurrence (transition)
3. Base case
4. Compute: top-down (memoization) or bottom-up (tabulation)

📌 Classic 1D DP:
• Fibonacci: dp[i] = dp[i-1] + dp[i-2]
• Climbing Stairs (1 or 2 steps): same as Fibonacci
• House Robber: dp[i] = max(dp[i-2] + arr[i], dp[i-1])
• Maximum sum subarray (Kadane's is DP): dp[i] = max(arr[i], dp[i-1]+arr[i])

📌 0/1 Knapsack:
  dp[i][w] = max value using items 0..i with capacity w
  if weight[i] > w: dp[i][w] = dp[i-1][w]  (skip)
  else: dp[i][w] = max(dp[i-1][w], dp[i-1][w-weight[i]] + value[i])
  Time: O(n×W)  |  Space: O(n×W) → optimize to O(W) with 1D DP

📌 Unbounded Knapsack: item can be used multiple times
  dp[w] = max over all items: dp[w-weight[i]] + value[i]

📌 Coin Change (minimum coins):
  dp[0]=0, dp[i] = min over all coins c: dp[i-c] + 1

🧠 Interview Tip: Draw the recursion tree first, identify overlapping subproblems, then memoize!`,
    },
    {
      title: "📘 Lesson 2 – String DP & Grid DP Cheat Sheet",
      body: `📌 LCS (Longest Common Subsequence):
  dp[i][j] = LCS of s1[0..i-1] and s2[0..j-1]
  if s1[i-1]==s2[j-1]: dp[i][j] = dp[i-1][j-1] + 1
  else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
  Time: O(m×n)

📌 Edit Distance (Levenshtein):
  if s1[i]==s2[j]: dp[i][j] = dp[i-1][j-1]
  else: dp[i][j] = 1 + min(dp[i-1][j],   ← delete
                             dp[i][j-1],   ← insert
                             dp[i-1][j-1]) ← replace

📌 Palindrome DP:
  Longest Palindromic Subsequence: LCS(s, reverse(s))
  Minimum insertions to make palindrome: n - LPS(s)
  Is palindrome? dp[i][j] = (s[i]==s[j]) && dp[i+1][j-1]

📌 Grid DP:
  Unique Paths: dp[i][j] = dp[i-1][j] + dp[i][j-1]
  Minimum Path Sum: dp[i][j] = grid[i][j] + min(dp[i-1][j], dp[i][j-1])

📌 LIS (Longest Increasing Subsequence):
  O(n²) DP: dp[i] = max(dp[j]+1) for all j<i where arr[j]<arr[i]
  O(n log n): Patience sorting / binary search on tails array

📌 Matrix Chain Multiplication:
  dp[i][j] = min cost to multiply matrices i to j
  dp[i][j] = min over k: dp[i][k] + dp[k+1][j] + cost(i,k,j)
  Time: O(n³)

🧠 Cheat:
LCS/Edit distance → 2D DP
Knapsack variants → decide include/exclude
Interval DP → try all split points
DP on subsets → bitmask DP`,
    },
  ],
  questions: [
    { q: "What are the two key properties required for DP?", options: ["Greedy + Sorting", "Optimal substructure + Overlapping subproblems", "Recursion + Backtracking", "Divide & Conquer + Memoization"], answer: 1 },
    { q: "0/1 Knapsack time complexity?", options: ["O(n²)", "O(n × W)", "O(n log n)", "O(2^n)"], answer: 1 },
    { q: "Longest Common Subsequence of 'ABCBDAB' and 'BDCAB'?", options: ["3", "4", "5", "6"], answer: 1 },
    { q: "Fibonacci using memoization reduces time from O(2^n) to:", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], answer: 2 },
    { q: "Coin change problem with coins=[1,5,10] and amount=15. Min coins?", options: ["1", "2", "3", "5"], answer: 0 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "House Robber: [2,7,9,3,1]. Max you can rob?", options: ["11", "12", "13", "14"], answer: 1 },
        { q: "Unique paths in m×n grid (no obstacles). Formula?", options: ["m×n", "C(m+n-2, m-1)", "m+n-2", "2^(m+n)"], answer: 1 },
        { q: "Maximum product subarray of [2,3,-2,4]. Answer?", options: ["6", "8", "12", "-48"], answer: 0 },
        { q: "Partition equal subset sum: can we partition [1,5,11,5] into two equal subsets?", options: ["Yes (sum=11)", "No", "Only if sorted", "Yes, always possible"], answer: 0 },
        { q: "Longest palindromic substring of 'babad'?", options: ["bab or aba (length 3)", "babad (length 5)", "a (length 1)", "ba (length 2)"], answer: 0 },
        { q: "Edit distance between 'horse' and 'ros'?", options: ["2", "3", "4", "5"], answer: 1 },
        { q: "Minimum cost climbing stairs: cost=[10,15,20]. Min cost?", options: ["10", "15", "20", "25"], answer: 1 },
        { q: "Number of ways to decode '226' (A=1, B=2…Z=26)?", options: ["2", "3", "4", "5"], answer: 1 },
        { q: "Best time to buy and sell stock with cooldown. Approach?", options: ["Greedy", "DP with 3 states: held/sold/cooldown", "Two pointer", "BFS"], answer: 1 },
        { q: "Word break: can 'leetcode' be segmented using ['leet','code']?", options: ["Yes", "No", "Only if dictionary sorted", "Depends on implementation"], answer: 0 },
        { q: "Regular expression matching with '.' and '*'. Time complexity?", options: ["O(n+m)", "O(n×m)", "O(n²)", "O(2^n)"], answer: 1 },
        { q: "Minimum number of jumps to reach end: [2,3,1,1,4]. Answer?", options: ["1", "2", "3", "4"], answer: 1 },
        { q: "Triangle minimum path sum (top to bottom). DP direction?", options: ["Top-down recursion only", "Bottom-up in-place O(n) space", "BFS", "Greedy"], answer: 1 },
        { q: "Number of LIS (Longest Increasing Subsequences): [1,3,5,4,7]. Count?", options: ["1", "2", "3", "4"], answer: 1 },
        { q: "Palindrome partitioning minimum cuts for 'aab'. Answer?", options: ["0", "1", "2", "3"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (FAANG Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Distinct subsequences of t in s: count ways. Time?", options: ["O(n+m)", "O(n×m)", "O(n² × m)", "O(2^n)"], answer: 1 },
        { q: "Burst balloons DP. What does dp[i][j] represent?", options: ["Max coins bursting balloon i..j last", "Max coins bursting i..j first", "Min cost", "Not possible with DP"], answer: 0 },
        { q: "Egg drop problem (k eggs, n floors). DP state?", options: ["dp[eggs][trials]", "dp[eggs][floors]", "dp[floors][attempts]", "All equivalent"], answer: 0 },
        { q: "Largest rectangle of 1s in binary matrix. Best approach?", options: ["O(n²×m) brute", "O(n×m) using histogram DP per row", "O(n×m log(nm))", "O(n²)"], answer: 1 },
        { q: "Number of ways to tile a 2×n board with 2×1 dominoes. Pattern?", options: ["Catalan number", "Fibonacci: f(n) = f(n-1) + f(n-2)", "2^n", "n!"], answer: 1 },
        { q: "DP on trees: maximum independent set. dp[node][0/1] means?", options: ["0=node not in set, 1=node in set", "0=leaf, 1=internal", "0=left child, 1=right child", "0=colored, 1=uncolored"], answer: 0 },
        { q: "Bitmask DP: TSP with n=20. State space size?", options: ["20!", "2^20 × 20 ≈ 20 million", "20²", "20³"], answer: 1 },
        { q: "Super egg drop: given k eggs and n floors, minimum trials in worst case. Optimal DP?", options: ["dp[k][n] = O(kn)", "dp[k][m] = sum: dp[k-1][t] + dp[k][m-1-t]; binary search optimization O(k n log n)", "O(n log n)", "O(2^n)"], answer: 1 },
        { q: "Count palindromic substrings using expand-around-center. Time?", options: ["O(n³)", "O(n²)", "O(n log n)", "O(n)"], answer: 1 },
        { q: "Optimal BST problem (minimize expected search cost given probabilities). Uses?", options: ["Greedy", "Interval DP O(n³)", "Binary search O(n log n)", "BFS O(V+E)"], answer: 1 },
      ]
    }
  ]
};

export const RECURSION_BACKTRACKING_TOPIC = {
  id: "dsa-recursion",
  name: "Recursion & Backtracking",
  lessons: ["Recursion Fundamentals", "Backtracking Template", "Subsets & Permutations", "N-Queens & Sudoku"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Recursion: Think Small, Solve Big",
      body: `🔹 Recursion = A function that calls itself on a SMALLER subproblem

📌 Anatomy of a Recursive Function:
1. BASE CASE: smallest input you can handle directly (stops recursion)
2. RECURSIVE CASE: call yourself with smaller input
3. TRUST THE RECURSION: assume recursive call works correctly

📌 Common Recursion Patterns:
• Linear: f(n) = f(n-1) + work → T(n) = T(n-1) + O(1) → O(n)
• Binary: f(n) = 2f(n/2) + work → T(n) = T(n/2) + O(1) → O(log n)
• Merge sort: T(n) = 2T(n/2) + O(n) → O(n log n)
• Tower of Hanoi: T(n) = 2T(n-1) + O(1) → O(2^n)

📌 Master Theorem for T(n) = aT(n/b) + O(n^c):
• If log_b(a) > c: T(n) = O(n^log_b(a))
• If log_b(a) = c: T(n) = O(n^c log n)
• If log_b(a) < c: T(n) = O(n^c)

📌 Tail Recursion:
• Recursive call is the LAST operation
• Can be optimized by compiler to O(1) stack space
• Iterative version is always preferred for tail recursion

📌 Key Insight: Recursion uses call stack → Space = O(depth)
For balanced tree: O(log n) | For linear: O(n)

🧠 Interview Tip: Always define what your function returns clearly. Trust it works for smaller input!`,
    },
    {
      title: "📘 Lesson 2 – Backtracking: Explore & Undo",
      body: `🔹 Backtracking = DFS + Undo

📌 Template:
  def backtrack(state, choices):
    if goal_reached(state): record result; return
    for each choice in choices:
      make choice  → modify state
      backtrack(updated_state, updated_choices)
      undo choice  ← KEY STEP (restore state)

📌 Classic Backtracking Problems:
• Subsets: 2^n subsets of n elements
• Permutations: n! permutations
• Combinations: C(n,k)
• N-Queens: place N queens on N×N board
• Sudoku Solver
• Word Search in grid
• Rat in a maze
• Letter combinations (phone number)

📌 Subsets Template:
  backtrack(index, current):
    add current to results
    for i from index to n:
      current.add(arr[i])
      backtrack(i+1, current)
      current.remove(last)  ← UNDO

📌 Pruning (speed up backtracking):
• Check constraints early to avoid dead branches
• Sort input first to enable early termination
• Bitmasking to track used elements

📌 Complexity:
  Subsets: O(2^n) | Permutations: O(n!) | Combinations: O(C(n,k))

🧠 Cheat: Backtracking = "Try this option, recurse, then undo it"
Always restore state after recursive call!`,
    },
  ],
  questions: [
    { q: "Time complexity of Tower of Hanoi for n discs?", options: ["O(n)", "O(n²)", "O(2^n)", "O(n log n)"], answer: 2 },
    { q: "Backtracking is essentially DFS with:", options: ["Memoization", "State undo (restore)", "BFS", "Sorting"], answer: 1 },
    { q: "Number of subsets of a set with n elements?", options: ["n!", "n²", "2^n", "n log n"], answer: 2 },
    { q: "In the N-Queens problem, the search space is reduced by:", options: ["Sorting", "Pruning invalid states early", "Memoization", "Binary search"], answer: 1 },
    { q: "Recursion uses which system resource implicitly?", options: ["Heap memory", "Call stack", "Queue", "Registry"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 10 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Generate all subsets of [1,2,3]. How many subsets?", options: ["6", "7", "8", "9"], answer: 2 },
        { q: "Permutations of [1,2,3]. How many?", options: ["3", "6", "9", "12"], answer: 1 },
        { q: "Letter combinations of '23': how many combinations?", options: ["6", "8", "9", "12"], answer: 2 },
        { q: "Combination sum [2,3,6,7] target=7. How many unique combinations?", options: ["2", "3", "4", "5"], answer: 0 },
        { q: "Word search: find 'ABCCED' in a grid using backtracking. Space complexity?", options: ["O(n²)", "O(word length) for recursion stack", "O(1)", "O(n×m)"], answer: 1 },
        { q: "Palindrome partitioning 'aab': how many palindrome partitions?", options: ["2", "3", "4", "5"], answer: 1 },
        { q: "Restore IP addresses from '25525511135': how many valid IPs?", options: ["1", "2", "3", "4"], answer: 1 },
        { q: "N-Queens for N=4: number of solutions?", options: ["1", "2", "3", "4"], answer: 1 },
        { q: "Sudoku solver: time complexity (9×9 board)?", options: ["O(9^81)", "O(9^(empty cells))", "O(81!)", "O(81²)"], answer: 1 },
        { q: "Rat in a maze 4×4 grid: backtracking explores at most how many paths?", options: ["O(2^n)", "O(4^n) worst case", "O(n!)", "O(n²)"], answer: 0 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (FAANG Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Wildcard matching with '?' and '*' using recursion. Memoized time complexity?", options: ["O(n+m)", "O(n×m)", "O(2^n)", "O(n!)"], answer: 1 },
        { q: "Generate all valid parentheses of n pairs. Number of results?", options: ["n!", "2^n", "Catalan number C(n)", "n²"], answer: 2 },
        { q: "Solve the expression add/subtract/multiply operators in num string. Approach?", options: ["DP", "Backtracking with running product tracking", "Greedy", "BFS"], answer: 1 },
        { q: "Count all paths in a grid with obstacles (backtracking vs DP)?", options: ["Backtracking always faster", "DP (memoization) is faster due to overlapping subproblems", "Same complexity", "BFS is fastest"], answer: 1 },
        { q: "Remove invalid parentheses (minimum removals to make valid). Approach?", options: ["Stack only", "BFS (level by level removal)", "DP", "Greedy"], answer: 1 },
        { q: "Zuma game: minimum moves to clear a row. Uses?", options: ["Greedy", "Interval DP + memoization", "BFS", "Backtracking without memo"], answer: 1 },
        { q: "Beautiful arrangement count (permutations with divisibility constraint N=15). Approach?", options: ["Brute force O(n!)", "Backtracking with pruning O(k) where k << n!", "DP O(n×2^n)", "B or C"], answer: 3 },
        { q: "24 Game: use 4 numbers with +−×÷ to get 24. Approach?", options: ["Brute force all orderings O(4! × 4³)", "Backtracking over all permutations × operators", "DP", "Greedy"], answer: 1 },
        { q: "Predict the winner (game theory): can player 1 win? Uses?", options: ["Greedy (always pick max)", "Minimax / DP", "BFS", "Sorting"], answer: 1 },
        { q: "Split array into k parts with equal XOR. Backtracking time?", options: ["O(n^k)", "O(2^n)", "O(n × k)", "O(n!)"], answer: 1 },
      ]
    }
  ]
};

export const HASHING_TOPIC = {
  id: "dsa-hashing",
  name: "Hashing & Hash Tables",
  lessons: ["Hash Functions", "Collision Handling", "HashMap Patterns", "Applications"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Hashing Fundamentals",
      body: `🔹 Hash Table = Key → hash function → index → value

📌 Average Time Complexities:
• Insert: O(1)  |  Delete: O(1)  |  Search: O(1)
• Worst case (all collisions): O(n)

📌 Hash Function Properties:
• Deterministic: same key → same hash always
• Uniform distribution: minimize collisions
• Fast to compute: O(1)

📌 Collision Resolution:
1. Chaining (Separate Chaining):
   Each slot is a linked list
   Load factor λ = n/m (n=elements, m=slots)
   Average O(1+λ) per operation
   
2. Open Addressing (Probing):
   Linear Probing: h(k,i) = (h(k) + i) mod m
   Quadratic Probing: h(k,i) = (h(k) + i²) mod m
   Double Hashing: h(k,i) = (h1(k) + i×h2(k)) mod m
   Primary clustering issue with linear probing!

📌 Load Factor and Rehashing:
• When λ > 0.75 (Java HashMap): resize to 2× and rehash
• Amortized O(1) for all operations
• Java HashMap: initial capacity 16, load factor 0.75

🧠 Cheat: HashMap → O(1) avg | TreeMap → O(log n) sorted
Use HashMap when you need O(1) lookup; TreeMap when you need sorted keys`,
    },
    {
      title: "📘 Lesson 2 – HashMap Patterns for Interviews",
      body: `📌 Pattern 1: Two Sum
  For each element x: check if (target-x) is in map
  → O(n) time O(n) space

📌 Pattern 2: Frequency Counting
  map[element]++ for all elements
  Used in: anagram detection, majority element, top K frequent

📌 Pattern 3: Prefix Sum + HashMap
  For subarray problems: store prefix_sum → first_index
  Check if (prefix_sum - k) seen before
  → Subarray sum equals k in O(n)

📌 Pattern 4: Group by property
  group anagrams: map sorted_string → [list of anagrams]
  map character_freq_tuple → [list of anagrams]

📌 Pattern 5: Sliding Window + HashMap
  Count distinct elements in window
  Expand right, shrink left when constraint violated
  map[char] = last seen index (for "no repeat" problems)

📌 Pattern 6: Union-Find as HashMap
  parent[x] = x initially
  Efficient for: number of connected components,
  detect cycles, grouping elements

📌 Common Problems:
  Two Sum → HashMap one pass
  Longest substring without repeat → HashMap + sliding window
  Group anagrams → HashMap with sorted key
  Top K frequent → HashMap + heap
  LRU Cache → HashMap + Doubly LL

🧠 Cheat: "Find pair with sum X" → HashMap | "Count occurrences" → HashMap
"Check if exists" → HashSet | "First/last seen index" → HashMap`,
    },
  ],
  questions: [
    { q: "Average time complexity of HashMap operations?", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], answer: 2 },
    { q: "Which collision resolution causes primary clustering?", options: ["Chaining", "Double hashing", "Linear probing", "Quadratic probing"], answer: 2 },
    { q: "Java HashMap default load factor and initial capacity?", options: ["0.75 and 8", "0.5 and 16", "0.75 and 16", "1.0 and 10"], answer: 2 },
    { q: "Find if two strings are anagrams. Best approach?", options: ["Sort both and compare", "HashMap frequency count", "Both work in O(n)", "Neither works"], answer: 2 },
    { q: "Two Sum problem optimal time complexity?", options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 10 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Longest substring without repeating characters: 'abcabcbb'. Answer?", options: ["2", "3", "4", "5"], answer: 1 },
        { q: "Group anagrams: ['eat','tea','tan','ate','nat','bat']. How many groups?", options: ["2", "3", "4", "5"], answer: 1 },
        { q: "Find majority element (appears > n/2 times). O(1) space approach?", options: ["Sort and find middle", "Boyer-Moore voting algorithm", "HashMap", "Binary search"], answer: 1 },
        { q: "Subarray sum equals k: count subarrays of [1,1,1] with k=2. Answer?", options: ["1", "2", "3", "4"], answer: 1 },
        { q: "4Sum: find all unique quadruplets. Reduce to which problem?", options: ["Two sum directly", "Two sum after fixing 2 elements with two pointers", "Sorting only", "Hashing only"], answer: 1 },
        { q: "Top K frequent elements: [1,1,1,2,2,3], k=2. Approach?", options: ["Sort by frequency O(n log n)", "Heap O(n log k)", "Bucket sort O(n)", "B or C, C is optimal"], answer: 3 },
        { q: "First unique character in 'leetcode'. Answer?", options: ["l", "e", "t", "o"], answer: 0 },
        { q: "Intersection of two arrays (unique elements). Best time?", options: ["O(n²)", "O(n log n) sort+two pointer", "O(n) using HashSet", "O(1)"], answer: 2 },
        { q: "Random pick index (equal probability for duplicates). Use?", options: ["HashMap + random", "Reservoir sampling", "Sort + binary search", "B is best for streaming data"], answer: 3 },
        { q: "Design HashMap from scratch. Main challenge?", options: ["Memory allocation", "Collision handling and resizing", "Key ordering", "Thread safety"], answer: 1 },
      ]
    }
  ]
};

export const HEAPS_TOPIC = {
  id: "dsa-heaps",
  name: "Heaps & Priority Queues",
  lessons: ["Heap Structure", "Heapify & Heap Operations", "Top K Problems", "Merge K Lists"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Heap: Complete Binary Tree with Order",
      body: `🔹 Heap = Complete Binary Tree where parent has priority over children

📌 Types:
• Min Heap: parent ≤ children (root = minimum)
• Max Heap: parent ≥ children (root = maximum)

📌 Key Operations (Time Complexity):
• Insert: O(log n) — add at end, bubble up (sift up)
• Extract Min/Max: O(log n) — swap root with last, remove, sift down
• Peek (get min/max): O(1)
• Build heap from n elements: O(n) — NOT O(n log n)!
• Heap sort: O(n log n)

📌 Array Representation (1-indexed):
• Parent of i: i/2
• Left child of i: 2i
• Right child of i: 2i+1

📌 Heapify (sift down):
  while i has children:
    largest/smallest = find among i, left(i), right(i)
    if i already satisfies heap property: break
    else: swap i with largest/smallest; i = largest/smallest

📌 Build Heap from Array (O(n)):
  Start from last non-leaf (n/2), sift down each to root

🧠 Tip: Java: PriorityQueue (min heap default)
Python: heapq module (min heap); use -x for max heap`,
    },
    {
      title: "📘 Lesson 2 – Top K & Merge K Patterns",
      body: `📌 Top K Frequent / Largest Elements:
  Method 1: Sort → O(n log n)
  Method 2: Min heap of size k → O(n log k)  ← preferred for large n
    For each element: push to heap; if size > k: pop min
    Result: k largest remain in heap
  
  Method 3: Bucket sort → O(n) when frequency bounded

📌 Kth Largest Element in Stream:
  Maintain min heap of size k
  On each new element: push; if size > k: pop
  Top of heap = kth largest → O(log k) per insertion

📌 Merge K Sorted Lists:
  Use min heap of size k storing (value, list_index, node)
  Extract min → push next element from that list
  Time: O(N log k) where N = total elements, k = number of lists

📌 Find Median in Data Stream:
  Maintain: max heap for lower half + min heap for upper half
  Keep sizes balanced (differ by at most 1)
  Median = top of max heap or average of both tops
  Each insertion: O(log n)

📌 Task Scheduler:
  Count frequencies → max heap
  Process most frequent task first
  Cool down constraint → greedy + heap

📌 Dijkstra uses min heap: O((V+E) log V)

🧠 Cheat:
"Find K largest" → min heap of size k
"Find K smallest" → max heap of size k
"Merge K sorted" → min heap with one element per list
"Median stream" → two heaps (max + min)`,
    },
  ],
  questions: [
    { q: "Root of a min heap contains:", options: ["Maximum element", "Minimum element", "Median", "Any element"], answer: 1 },
    { q: "Time to build a heap from n elements?", options: ["O(n log n)", "O(n)", "O(log n)", "O(n²)"], answer: 1 },
    { q: "To find Kth largest element efficiently, use:", options: ["Sort the array", "Min heap of size k", "Max heap", "Binary search"], answer: 1 },
    { q: "In array-based heap (1-indexed), parent of node i is at index:", options: ["i+1", "i-1", "i/2", "2i"], answer: 2 },
    { q: "Merge k sorted lists of total n elements using heap. Time?", options: ["O(n log n)", "O(n log k)", "O(n × k)", "O(n)"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 10 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Find the kth largest element in [3,2,1,5,6,4], k=2. Answer?", options: ["3", "4", "5", "6"], answer: 2 },
        { q: "Top K frequent elements uses min heap of size:", options: ["n", "k", "n-k", "log n"], answer: 1 },
        { q: "Merge 3 sorted arrays [1,4,7], [2,5,8], [3,6,9]. First extracted element from heap?", options: ["1", "2", "3", "4"], answer: 0 },
        { q: "Median of [1,2,3,4,5]. With two-heap approach: sizes?", options: ["Max heap: 3, Min heap: 2", "Max heap: 2, Min heap: 3", "Equal: 2.5 each", "Max heap: 5, Min heap: 0"], answer: 0 },
        { q: "Task Scheduler CPU idle time for tasks=['A','A','A','B','B','B'], n=2?", options: ["1", "2", "3", "0"], answer: 1 },
        { q: "Find running median: after inserting [5,15,1,3]. Median after all insertions?", options: ["3", "4", "5", "6"], answer: 1 },
        { q: "Reorganize string: rearrange so no two adjacent chars same. Uses?", options: ["Sorting", "Max heap (greedy with most frequent)", "Queue", "Stack"], answer: 1 },
        { q: "K closest points to origin from [(1,3),(-2,2)], k=1. Answer?", options: ["(1,3)", "(-2,2)", "Both", "Neither"], answer: 1 },
        { q: "Ugly numbers (factors only 2,3,5): find 10th ugly number. Uses?", options: ["Brute force", "Three pointers + dynamic array", "Min heap", "B or C both work"], answer: 3 },
        { q: "Minimum cost to connect ropes (always pick 2 smallest). Uses?", options: ["Sorting once", "Min heap for O(n log n)", "Greedy without heap", "DP"], answer: 1 },
      ]
    }
  ]
};

export const TRIES_TOPIC = {
  id: "dsa-tries",
  name: "Tries (Prefix Trees)",
  lessons: ["Trie Structure", "Insert & Search", "Applications"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Trie: The String Specialist",
      body: `🔹 Trie (Prefix Tree) = Tree for storing strings character by character

📌 Structure:
  Each node: array[26] of child pointers + isEndOfWord flag
  Root = empty node
  Each path from root to marked node = a word

📌 Core Operations:
• Insert word: Time O(L) where L = word length
• Search word: Time O(L)
• StartsWith prefix: Time O(L)
• Delete: O(L) — careful with shared prefixes

📌 Space: O(ALPHABET_SIZE × total_characters_of_all_words)
  = O(26 × n × L) in worst case

📌 Advantages over HashMap:
• Prefix search (autocomplete): HashMap can't do this efficiently
• Sorted output of all words with prefix
• Space-efficient for many words with common prefixes
• Wildcard matching

📌 Applications:
• Autocomplete / search suggestions
• Spell checker
• IP routing (longest prefix matching)
• Word games: Boggle, Scrabble
• Maximum XOR of two numbers (binary trie)

📌 Compressed Trie (Radix Tree / Patricia Tree):
  Merge single-child nodes → less space for long shared prefixes

🧠 Cheat: String problems with PREFIX → Trie
XOR maximization → Binary Trie
Multiple pattern matching → Trie (Aho-Corasick)`,
    },
  ],
  questions: [
    { q: "Time complexity to insert a word of length L into a Trie?", options: ["O(L²)", "O(L)", "O(log L)", "O(1)"], answer: 1 },
    { q: "Trie is best suited for which type of queries?", options: ["Range queries", "Frequency queries", "Prefix searches", "Sorting"], answer: 2 },
    { q: "Maximum XOR of two numbers in an array uses:", options: ["Sorting", "DP", "Binary Trie", "HashMap"], answer: 2 },
    { q: "Each node in a standard Trie for lowercase English letters has at most how many children?", options: ["2", "10", "26", "52"], answer: 2 },
    { q: "Autocomplete feature is most naturally implemented with:", options: ["HashMap", "BST", "Trie", "Heap"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 10 Questions (Placement Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Design a Trie: insert, search, startsWith. Space per node?", options: ["O(1)", "O(26) for children array", "O(n)", "O(log n)"], answer: 1 },
        { q: "Longest word with all prefixes in dictionary. Uses?", options: ["Sort + BFS on Trie", "Trie insert all, DFS finding deepest valid", "HashMap", "B is optimal"], answer: 3 },
        { q: "Find all words in board (Boggle). Use Trie to prune search?", options: ["Yes: stop DFS when prefix not in Trie", "No: Trie doesn't help here", "Only for 4-letter words", "Only with sorted board"], answer: 0 },
        { q: "Replace words: replace derivatives with root words using Trie. Time?", options: ["O(total chars in sentence × total chars in dictionary)", "O(total chars in sentence) after O(total chars in dict) build", "O(n log n)", "O(n²)"], answer: 1 },
        { q: "Map Sum Pairs: insert word with value, sum values of words with given prefix. Data structure?", options: ["HashMap", "Trie with sum stored at each node", "BST", "Sorted array"], answer: 1 },
        { q: "Stream of characters: search function checks if any word ends in current suffix. Optimal?", options: ["HashMap", "Reverse words in Trie, match as chars arrive", "BFS on each character", "KMP"], answer: 1 },
        { q: "Word Search II: find all words from list in grid. Why is Trie better than HashSet here?", options: ["Faster lookup", "Prunes DFS branches when no word has that prefix", "Less memory", "Handles duplicates"], answer: 1 },
        { q: "Maximum XOR pair from array [3,10,5,25,2,8]. Answer?", options: ["25", "28", "30", "32"], answer: 1 },
        { q: "Count distinct substrings of a string using Trie. Insert every suffix. Time?", options: ["O(n)", "O(n²)", "O(n log n)", "O(n!)"], answer: 1 },
        { q: "Prefix sum with Trie for XOR problems: binary Trie stores numbers bit by:", options: ["LSB to MSB", "MSB to LSB", "Both work", "Random order"], answer: 1 },
      ]
    }
  ]
};

export const DSA_MOCK_TEST_1 = {
  id: "dsa-mock1",
  label: "DSA Mock Test 1",
  company: "TCS / Infosys / Wipro Pattern",
  duration: 30,
  totalQuestions: 20,
  passingScore: 70,
  questions: [
    { id: 1, q: "Time complexity of accessing element in array by index?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
    { id: 2, q: "Which data structure uses LIFO principle?", options: ["Queue", "Stack", "Heap", "Tree"], answer: 1 },
    { id: 3, q: "Inorder traversal of BST gives:", options: ["Random order", "Reverse sorted", "Sorted order", "Level order"], answer: 2 },
    { id: 4, q: "BFS uses which data structure?", options: ["Stack", "Queue", "Heap", "Array"], answer: 1 },
    { id: 5, q: "Time complexity of binary search?", options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"], answer: 2 },
    { id: 6, q: "Which sorting algorithm has O(n log n) guaranteed worst case and is stable?", options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"], answer: 2 },
    { id: 7, q: "Floyd's cycle detection uses:", options: ["BFS", "Slow and Fast pointers", "Stack", "Recursion"], answer: 1 },
    { id: 8, q: "Average time for HashMap search?", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], answer: 2 },
    { id: 9, q: "Root of a min heap contains:", options: ["Maximum", "Minimum", "Median", "Any element"], answer: 1 },
    { id: 10, q: "Two Sum problem optimal time complexity using HashMap?", options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], answer: 2 },
    { id: 11, q: "Delete node in singly linked list given pointer to it (not last): time?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
    { id: 12, q: "Topological sort is only applicable to:", options: ["Undirected graphs", "DAGs", "Trees", "Complete graphs"], answer: 1 },
    { id: 13, q: "Dynamic programming requires:", options: ["Greedy choice + sorting", "Optimal substructure + overlapping subproblems", "Divide & Conquer", "BFS + DFS"], answer: 1 },
    { id: 14, q: "Longest Common Subsequence of 'ABCD' and 'ACDF'?", options: ["2", "3", "4", "1"], answer: 1 },
    { id: 15, q: "In Trie, each node for lowercase English stores at most how many children?", options: ["2", "10", "26", "52"], answer: 2 },
    { id: 16, q: "Build heap from n elements time complexity?", options: ["O(n log n)", "O(n)", "O(log n)", "O(n²)"], answer: 1 },
    { id: 17, q: "Quick sort worst case occurs when:", options: ["Random input", "Already sorted array", "All elements equal", "B or C"], answer: 3 },
    { id: 18, q: "Kadane's algorithm solves:", options: ["Maximum product subarray", "Maximum sum subarray", "Sorting", "Shortest path"], answer: 1 },
    { id: 19, q: "Find the height of a balanced BST with n nodes?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], answer: 2 },
    { id: 20, q: "Which algorithm is used for single-source shortest path with negative weights?", options: ["Dijkstra", "BFS", "Bellman-Ford", "Floyd-Warshall"], answer: 2 },
  ]
};

export const DSA_MOCK_TEST_2 = {
  id: "dsa-mock2",
  label: "DSA Mock Test 2",
  company: "Accenture / Cognizant / HCL Pattern",
  duration: 35,
  totalQuestions: 20,
  passingScore: 70,
  questions: [
    { id: 1, q: "Sliding window is used to solve problems involving:", options: ["Sorting", "Contiguous subarrays", "Tree traversal", "Graph BFS"], answer: 1 },
    { id: 2, q: "LRU Cache is best implemented using:", options: ["Array + binary search", "Doubly LL + HashMap", "Stack", "Queue"], answer: 1 },
    { id: 3, q: "Dijkstra's algorithm fails when graph has:", options: ["Cycles", "Negative weight edges", "Disconnected components", "Weighted edges"], answer: 1 },
    { id: 4, q: "Which DP recurrence solves 0/1 Knapsack?", options: ["dp[i][w]=dp[i-1][w-1]+v[i]", "dp[i][w]=max(dp[i-1][w], dp[i-1][w-wt[i]]+v[i])", "dp[i][w]=dp[i][w-1]+1", "dp[i][w]=dp[i-1][w]+dp[i-1][w-1]"], answer: 1 },
    { id: 5, q: "Merge sort of linked list is preferred over quick sort because:", options: ["Merge sort is faster", "Linked list doesn't support random access (no good pivot)", "Merge sort uses less memory", "Quick sort doesn't work on lists"], answer: 1 },
    { id: 6, q: "Find all subsets of [1,2,3]. How many total?", options: ["6", "7", "8", "9"], answer: 2 },
    { id: 7, q: "Which traversal visits root BEFORE children?", options: ["Inorder", "Postorder", "Preorder", "Level-order"], answer: 2 },
    { id: 8, q: "Rotate array [1,2,3,4,5] right by 2. Result?", options: ["[4,5,1,2,3]", "[3,4,5,1,2]", "[5,4,3,2,1]", "[2,3,4,5,1]"], answer: 0 },
    { id: 9, q: "Detect cycle in undirected graph using DFS requires tracking:", options: ["Visited array only", "Visited + parent node", "Distance array", "Stack of nodes"], answer: 1 },
    { id: 10, q: "Kth largest element using min-heap: size of heap maintained?", options: ["n", "k", "n-k", "log n"], answer: 1 },
    { id: 11, q: "Stack can be implemented using queue(s). How many queues needed for O(1) pop?", options: ["1", "2", "3", "Not possible"], answer: 1 },
    { id: 12, q: "Trie startsWith operation time complexity?", options: ["O(n)", "O(length of prefix)", "O(1)", "O(n log n)"], answer: 1 },
    { id: 13, q: "Next greater element problem is solved optimally using:", options: ["Sorting", "Monotonic stack", "BFS", "Binary search"], answer: 1 },
    { id: 14, q: "Number of islands: grid traversal approach?", options: ["DFS/BFS flood fill", "Sorting", "DP", "Binary search"], answer: 0 },
    { id: 15, q: "House Robber [2,7,9,3,1] max rob?", options: ["11", "12", "13", "14"], answer: 1 },
    { id: 16, q: "Reverse a linked list in O(n) time O(1) space: approach?", options: ["Recursion only", "Iterative with prev/curr/next pointers", "Array copy and reverse", "Stack approach"], answer: 1 },
    { id: 17, q: "Two pointer works best on:", options: ["Unsorted arrays", "Sorted arrays", "Hash maps", "Trees"], answer: 1 },
    { id: 18, q: "Balanced parentheses check: '{[()]}' is balanced?", options: ["Yes", "No", "Partially", "Depends"], answer: 0 },
    { id: 19, q: "Edit distance between 'kitten' and 'sitting'?", options: ["2", "3", "4", "5"], answer: 1 },
    { id: 20, q: "Which MST algorithm uses Union-Find?", options: ["Prim's", "Dijkstra's", "Kruskal's", "Bellman-Ford"], answer: 2 },
  ]
};

export const DSA_MOCK_TEST_3 = {
  id: "dsa-mock3",
  label: "DSA Mock Test 3",
  company: "Amazon / Google / Microsoft Pattern",
  duration: 40,
  totalQuestions: 20,
  passingScore: 70,
  questions: [
    { id: 1, q: "Largest rectangle in histogram uses which data structure?", options: ["Queue", "Monotonic Stack", "Heap", "DP table"], answer: 1 },
    { id: 2, q: "Median in data stream uses:", options: ["Single sorted array", "Two heaps (max + min)", "Queue", "BST"], answer: 1 },
    { id: 3, q: "Merge k sorted lists of total n elements. Time with min-heap?", options: ["O(n log n)", "O(n log k)", "O(n × k)", "O(k log n)"], answer: 1 },
    { id: 4, q: "Find starting node of cycle in linked list (after Floyd's detection): approach?", options: ["Reset one pointer to head, move both by 1", "Move fast back to start", "Count cycle length", "BFS from meeting point"], answer: 0 },
    { id: 5, q: "Segment tree supports range queries in:", options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"], answer: 2 },
    { id: 6, q: "LCS of 'ABCBDAB' and 'BDCAB'?", options: ["3", "4", "5", "6"], answer: 1 },
    { id: 7, q: "Strongly Connected Components uses:", options: ["BFS only", "Kosaraju's or Tarjan's (both O(V+E))", "Dijkstra", "Union-Find"], answer: 1 },
    { id: 8, q: "Binary search on answer: 'minimum largest sum when splitting array into k parts'. What to binary search?", options: ["Array indices", "The answer value (largest sum)", "Number of splits", "Array length"], answer: 1 },
    { id: 9, q: "Maximum XOR of two numbers in array uses:", options: ["Sorting + XOR", "Binary Trie", "DP", "HashMap"], answer: 1 },
    { id: 10, q: "Design O(1) get and put with LRU eviction needs:", options: ["BST + Queue", "HashMap + Doubly Linked List", "Stack + HashMap", "Array + HashMap"], answer: 1 },
    { id: 11, q: "Reconstruct binary tree from preorder and inorder: time with hashmap?", options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], answer: 2 },
    { id: 12, q: "N-Queens for N=4 has how many solutions?", options: ["1", "2", "3", "4"], answer: 1 },
    { id: 13, q: "Word ladder problem uses which algorithm for shortest path?", options: ["DFS", "BFS", "Dijkstra", "DP"], answer: 1 },
    { id: 14, q: "Copy linked list with random pointers O(n) O(1) space: technique?", options: ["HashMap approach", "Interweave clone nodes between original", "DFS", "Recursion"], answer: 1 },
    { id: 15, q: "Burst balloons: dp[i][j] = max coins by bursting all in range (i,j). dp type?", options: ["1D DP", "Interval DP", "Bitmask DP", "Tree DP"], answer: 1 },
    { id: 16, q: "Trapping rain water: most space-efficient approach?", options: ["Two arrays O(n) space", "Two pointer O(1) space", "Stack O(n) space", "DP O(n) space"], answer: 1 },
    { id: 17, q: "Count number of distinct islands (shape-sensitive) uses:", options: ["BFS with coordinates", "DFS with relative path encoding", "Union-Find", "DP"], answer: 1 },
    { id: 18, q: "Skip list average search complexity?", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], answer: 1 },
    { id: 19, q: "Minimum window substring 'ADOBECODEBANC' containing 'ABC': minimum window?", options: ["BANC", "ADOBEC", "CODEBA", "ADOBE"], answer: 0 },
    { id: 20, q: "Morris Traversal achieves inorder traversal in O(n) time and:", options: ["O(n) space", "O(log n) space", "O(1) space", "O(n²) space"], answer: 2 },
  ]
};

export const ALL_DSA_MOCK_TESTS = [DSA_MOCK_TEST_1, DSA_MOCK_TEST_2, DSA_MOCK_TEST_3];