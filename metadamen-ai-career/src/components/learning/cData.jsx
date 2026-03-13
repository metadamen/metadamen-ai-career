// ─── C Basics & OOP C++ Curriculum Data ──────────────────────────────────────

export const C_BASICS_TOPIC = {
  id: "c-basics",
  name: "Basics of C Programming",
  lessons: ["C Program Structure", "Data Types & Operators", "Control Flow", "Functions & Recursion"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – C Fundamentals",
      body: `🔹 C is a procedural, compiled, middle-level language. Used in OS, embedded systems, compilers.

📌 Basic Program Structure:
  #include <stdio.h>
  int main() {
    printf("Hello, World!\\n");
    return 0;
  }

📌 Data Types:
  int      → 4 bytes, range: -2^31 to 2^31-1
  long     → 8 bytes (64-bit)
  char     → 1 byte, ASCII character
  float    → 4 bytes, ~7 decimal digits precision
  double   → 8 bytes, ~15 decimal digits precision
  void     → no value

📌 Modifiers: signed, unsigned, short, long
  unsigned int → 0 to 2^32-1 (no negative)

📌 Format Specifiers:
  %d → int | %ld → long | %f → float | %lf → double
  %c → char | %s → string | %p → pointer | %x → hex

📌 Operators:
  Arithmetic: + - * / % 
  Relational: == != < > <= >=
  Logical: && || !
  Bitwise: & | ^ ~ << >>
  Assignment: = += -= *= /= %=
  Increment/Decrement: ++ --
  Ternary: condition ? val_if_true : val_if_false
  sizeof: sizeof(int) returns 4

📌 Operator Precedence (high to low, simplified):
  () [] → * / % → + - → << >> → < > → == != → & → | → && → || → ?: → =

🧠 Tip: i++ vs ++i: both increment, but i++ returns old value, ++i returns new value!`,
    },
    {
      title: "📘 Lesson 2 – Pointers, Arrays & Memory",
      body: `📌 Pointers:
  int x = 10;
  int *ptr = &x;    // ptr holds address of x
  *ptr = 20;        // dereference: changes x to 20
  
  ptr + 1 → moves to next int (by sizeof(int) = 4 bytes)
  
  NULL pointer: int *ptr = NULL; → good practice when not pointing to anything
  Void pointer: void *ptr; → can hold any type's address

📌 Arrays:
  int arr[5] = {1, 2, 3, 4, 5};
  arr[0] = first element | arr is address of first element
  Array name = pointer to first element
  sizeof(arr) / sizeof(arr[0]) = number of elements

📌 Pointer Arithmetic:
  arr + i = address of arr[i]
  *(arr + i) = arr[i]
  
  2D array: int mat[3][4]; → mat[i][j] = *(*(mat+i)+j)

📌 Strings in C:
  char str[] = "Hello"; → null-terminated (\\0 at end)
  strlen(str) = 5 (not counting \\0)
  strcpy(dest, src) | strcat(dest, src) | strcmp(s1, s2)
  Don't use str1 == str2 for comparison → use strcmp()!

📌 Dynamic Memory:
  malloc(n) → allocates n bytes, uninitialized, returns void*
  calloc(n, size) → allocates n×size bytes, initialized to 0
  realloc(ptr, new_size) → resize allocation
  free(ptr) → release memory
  
  int *arr = (int*)malloc(n * sizeof(int));
  free(arr);
  
  Memory leak: forgetting to free allocated memory
  Dangling pointer: using pointer after free()

📌 Stack vs Heap:
  Stack: local variables, function calls (automatic, faster, limited size)
  Heap: dynamic memory (malloc/free), larger, manual management

🧠 Cheat: Always free() what you malloc() | Always check NULL after malloc!`,
    },
  ],
  questions: [
    { q: "What does *ptr mean when ptr is a pointer?", options: ["Address of ptr", "Value at the address ptr points to", "Size of ptr", "NULL pointer"], answer: 1 },
    { q: "sizeof(int) on a 64-bit system is typically:", options: ["2 bytes", "4 bytes", "8 bytes", "Depends on compiler"], answer: 1 },
    { q: "strcmp(s1, s2) returns 0 when:", options: ["s1 < s2", "s1 > s2", "s1 == s2 (equal strings)", "Always"], answer: 2 },
    { q: "malloc() returns:", options: ["NULL always", "void* pointer to allocated memory", "int pointer", "Zero-initialized memory"], answer: 1 },
    { q: "i++ vs ++i: which returns the original value?", options: ["++i", "i++", "Both same", "Neither"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (C Programming Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "int arr[5]; arr[5] = 10; This is:", options: ["Valid", "Array out of bounds (undefined behavior)", "Compile error", "Always 0"], answer: 1 },
        { q: "Pointer to pointer: int **ptr. *ptr is a:", options: ["int value", "int pointer", "int array", "void pointer"], answer: 1 },
        { q: "calloc vs malloc: calloc:", options: ["Faster always", "Initializes memory to 0", "Takes one argument", "Can't be freed"], answer: 1 },
        { q: "Function passing array: void f(int arr[], int n). arr inside f is:", options: ["Copy of array", "Pointer to first element", "Reference", "Static array"], answer: 1 },
        { q: "What is a segmentation fault?", options: ["Syntax error", "Accessing memory you don't have permission to access", "Stack overflow always", "Null pointer only"], answer: 1 },
        { q: "Dangling pointer occurs when:", options: ["Pointer not initialized", "Pointer used after the memory it points to is freed", "NULL pointer used", "Pointer arithmetic overflow"], answer: 1 },
        { q: "Structure in C: struct Point {int x; int y;}; sizeof(struct Point) is:", options: ["4", "8", "Depends on alignment/padding", "2"], answer: 2 },
        { q: "static variable inside function:", options: ["Destroyed after function returns", "Retains value between function calls", "Allocated on heap", "Thread-safe automatically"], answer: 1 },
        { q: "Bit manipulation: x & (x-1) does what?", options: ["Clears all bits", "Clears the lowest set bit", "Sets all bits", "Counts bits"], answer: 1 },
        { q: "Recursion requires which data structure internally?", options: ["Queue", "Heap", "Stack (call stack)", "Array"], answer: 2 },
        { q: "printf(\"%d\", 5 > 3) prints:", options: ["5", "3", "1", "true"], answer: 2 },
        { q: "What does free(NULL) do?", options: ["Crash", "Undefined behavior", "Does nothing (safe)", "Memory leak"], answer: 2 },
        { q: "Endianness: Little-endian stores least significant byte:", options: ["At highest address", "At lowest address", "In the middle", "Separately"], answer: 1 },
        { q: "volatile keyword in C means:", options: ["Constant value", "Variable may change outside program's control (don't optimize)", "Thread-safe", "Static storage"], answer: 1 },
        { q: "Function pointer syntax for int func(int, int):", options: ["int *f(int,int)", "int (*f)(int,int)", "int f*(int,int)", "(*int)f(int,int)"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced C Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Memory layout of C program (low to high address):", options: ["Stack, Heap, BSS, Data, Text", "Text, Data, BSS, Heap, Stack", "BSS, Stack, Heap, Text, Data", "Random by OS"], answer: 1 },
        { q: "BSS segment contains:", options: ["Initialized global variables", "Uninitialized global/static variables", "Code", "Stack frames"], answer: 1 },
        { q: "restrict keyword in C99 means:", options: ["Pointer is const", "No other pointer will alias this memory (optimization hint)", "Thread-safe pointer", "Atomic access"], answer: 1 },
        { q: "setjmp/longjmp are used for:", options: ["Dynamic memory", "Non-local jumps (like exceptions in C)", "File I/O", "String operations"], answer: 1 },
        { q: "Undefined behavior in C: accessing array out of bounds:", options: ["Always crashes", "Always returns 0", "Can do anything (UB — no guarantee)", "Triggers signal"], answer: 2 },
        { q: "Flexible array member in struct (C99):", options: ["Not allowed", "Last member can be int arr[]; (zero-length array)", "Only for char", "Requires malloc only"], answer: 1 },
        { q: "What does typeof(x) do? (GCC extension)", options: ["Prints type", "Returns type of x for declarations", "Casts x", "Sizeof x"], answer: 1 },
        { q: "Inline function vs macro: inline functions:", options: ["Same as macro", "Type-safe, can be debugged, no side effects from args", "Always faster", "Cannot recurse"], answer: 1 },
        { q: "longjmp across function frames causes:", options: ["Stack frames to be properly cleaned up", "Stack unwinding without destructors (C has none, but risky)", "Normal return", "Memory leak automatically"], answer: 1 },
        { q: "POSIX mmap() for files maps:", options: ["File to disk", "File content to virtual address space", "File to heap only", "File to registers"], answer: 1 },
      ]
    }
  ]
};

export const C_ARRAYS_STRINGS_TOPIC = {
  id: "c-arrays-strings",
  name: "Arrays, Strings & Structures in C",
  lessons: ["1D & 2D Arrays", "Strings & String Functions", "Structures & Unions", "File I/O"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Arrays & Strings Deep Dive",
      body: `📌 Arrays: Contiguous memory of same type.
  int arr[5] = {1,2,3,4,5};
  Access: arr[i] in O(1)
  Array of chars = string (terminated with '\\0')
  
  2D Array:
  int matrix[3][4];  // 3 rows, 4 columns
  matrix[i][j] = *(*(matrix+i)+j)
  Stored row-major in memory
  
  Dynamic 2D array:
  int **mat = malloc(rows * sizeof(int*));
  for(i) mat[i] = malloc(cols * sizeof(int));

📌 String Functions (string.h):
  strlen(s)          → length (not counting '\\0')
  strcpy(dst, src)   → copy src to dst
  strncpy(dst, src, n) → copy at most n chars (safer)
  strcat(dst, src)   → concatenate
  strcmp(s1, s2)     → 0 if equal, <0 if s1<s2, >0 if s1>s2
  strncmp(s1, s2, n) → compare first n chars
  strchr(s, c)       → pointer to first occurrence of c in s
  strstr(s1, s2)     → pointer to first occurrence of s2 in s1
  atoi(s)            → string to int
  sprintf(buf, fmt, ...) → write to string buffer

📌 String Safety:
  Never use gets() → buffer overflow vulnerability!
  Use fgets(buf, size, stdin) instead
  Use snprintf() instead of sprintf()

📌 Character Functions (ctype.h):
  isalpha(c) | isdigit(c) | isalnum(c) | isupper(c) | islower(c)
  toupper(c) | tolower(c)

🧠 Tip: String comparison with == compares addresses, not content → Use strcmp()!`,
    },
    {
      title: "📘 Lesson 2 – Structures, Unions & File I/O",
      body: `📌 Structures:
  struct Student {
    int id;
    char name[50];
    float gpa;
  };
  
  struct Student s1 = {1, "Alice", 3.8};
  s1.name → access member
  
  Pointer to struct:
  struct Student *ptr = &s1;
  ptr->name  (same as (*ptr).name)
  
  Self-referential struct (Linked List):
  struct Node {
    int data;
    struct Node *next;
  };

📌 Typedef:
  typedef struct { int x; int y; } Point;
  Point p = {3, 4};

📌 Union:
  Members share same memory space
  union Data { int i; float f; char c; };
  Size = max of all members
  Only one member valid at a time
  Use case: type punning, save memory

📌 Bit Fields:
  struct Flags { unsigned int read:1; unsigned int write:1; unsigned int exec:1; };
  Saves memory for boolean flags

📌 File I/O:
  FILE *f = fopen("file.txt", "r");  // "r", "w", "a", "rb", "wb"
  fscanf(f, "%d", &n);
  fprintf(f, "%d\\n", n);
  fgets(buf, size, f);
  fclose(f);
  
  Binary I/O:
  fread(ptr, size, count, f);
  fwrite(ptr, size, count, f);
  fseek(f, offset, SEEK_SET/SEEK_CUR/SEEK_END);
  ftell(f);  → current position

📌 Error handling:
  if (f == NULL) { perror("Error"); exit(1); }
  ferror(f) | feof(f)

🧠 Cheat: Arrow → for struct pointer | Dot . for struct value
Union shares memory; struct has separate memory per member`,
    },
  ],
  questions: [
    { q: "How are 2D arrays stored in C memory?", options: ["Column-major", "Row-major", "Random", "As linked list"], answer: 1 },
    { q: "Why should gets() be avoided?", options: ["It's slow", "Buffer overflow vulnerability (no length limit)", "Not standard", "Only reads one char"], answer: 1 },
    { q: "Union vs Structure: union size equals:", options: ["Sum of all member sizes", "Size of largest member", "Average member size", "Smallest member size"], answer: 1 },
    { q: "Accessing struct member via pointer uses:", options: [". (dot)", "-> (arrow)", "* (dereference)", "& (address-of)"], answer: 1 },
    { q: "fopen() returns NULL when:", options: ["File opened successfully", "File not found or permission denied", "File is empty", "Always after first open"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 12 Questions (C Arrays/Structures Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Passing 2D array to function: correct parameter declaration?", options: ["int arr[][]", "int arr[][COLS]", "int **arr only", "int *arr[COLS]"], answer: 1 },
        { q: "sizeof(struct) may be larger than sum of members due to:", options: ["Pointer overhead", "Alignment padding", "Name storage", "Error"], answer: 1 },
        { q: "Null character '\\0' in string array:", options: ["Optional", "Marks end of string", "Replaces last char", "Not needed"], answer: 1 },
        { q: "strncpy(dst, src, n) does NOT guarantee:", options: ["Copying n chars", "Null-termination when src longer than n", "Partial copy", "Correct copy"], answer: 1 },
        { q: "Bit field struct Flags {unsigned read:1; unsigned write:1;}: sizeof?", options: ["2 bytes always", "1 byte usually (implementation-defined)", "4 bytes", "8 bytes"], answer: 1 },
        { q: "fseek(f, 0, SEEK_END) followed by ftell(f) gives:", options: ["Start of file", "File size in bytes", "0", "Number of lines"], answer: 1 },
        { q: "Array of strings: char names[5][20] stores:", options: ["5 pointers to strings", "5 strings each up to 19 chars + null", "20 strings of length 5", "Dynamic strings"], answer: 1 },
        { q: "Linked list node defined as struct Node with self-referential pointer demonstrates:", options: ["Array concept", "Recursive structure definition", "Union", "File I/O"], answer: 1 },
        { q: "atoi(\"123abc\") returns:", options: ["Error", "123 (stops at non-digit)", "0", "Undefined"], answer: 1 },
        { q: "fread(ptr, sizeof(int), 5, f) reads:", options: ["5 bytes", "5 integers (5 × sizeof(int) bytes)", "1 integer", "Until EOF"], answer: 1 },
        { q: "String literal \"Hello\" stored in:", options: ["Stack", "Heap", "Read-only data segment (modifying = UB)", "BSS"], answer: 2 },
        { q: "memcpy vs memmove: memmove handles:", options: ["Larger buffers", "Overlapping source and destination", "Strings only", "Dynamic memory only"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced C Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "Struct padding can be eliminated using:", options: ["volatile", "__attribute__((packed)) (GCC) / #pragma pack", "register", "extern"], answer: 1 },
        { q: "Variable-length array (VLA) in C99: int arr[n]; n determined at runtime. Stored on:", options: ["Heap", "Stack (size known only at runtime)", "BSS", "Data segment"], answer: 1 },
        { q: "Compound literal in C99: (int[]){1,2,3} creates:", options: ["Array on heap", "Temporary array (on stack or static storage)", "Named array", "Pointer only"], answer: 1 },
        { q: "Designated initializer: struct Point p = {.y=5, .x=3} is valid in:", options: ["C89 only", "C99 and later", "C++ only", "GNU C only"], answer: 1 },
        { q: "Function pointers in C: array of function pointers used for:", options: ["Sorting only", "Dispatch tables / callback tables (like vtable)", "Memory management", "String ops"], answer: 1 },
        { q: "Reentrant function is safe to:", options: ["Call from multiple processes", "Call recursively or from multiple threads simultaneously", "Call with NULL args", "Call without return"], answer: 1 },
        { q: "C11 _Atomic qualifier provides:", options: ["Performance optimization", "Atomic operations for lock-free programming", "Const memory", "Volatile semantics"], answer: 1 },
        { q: "alloca() allocates memory on:", options: ["Heap", "Stack (freed automatically when function returns)", "BSS", "Data segment"], answer: 1 },
        { q: "Pointer aliasing and strict aliasing rule in C: reading int through char* is:", options: ["Forbidden", "Allowed (char* can alias anything)", "Only in C++", "Undefined behavior"], answer: 1 },
        { q: "Memory mapped I/O in embedded C: volatile int *reg = (volatile int*)0x40000000 reads:", options: ["Cached value", "Actual hardware register value (no CPU cache)", "Random", "NULL"], answer: 1 },
      ]
    }
  ]
};

export const OOP_INTRO_TOPIC = {
  id: "oop-intro",
  name: "OOP Concepts & C++ Fundamentals",
  lessons: ["4 Pillars of OOP", "Classes & Objects", "Constructors & Destructors", "this Pointer"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – OOP: The 4 Pillars",
      body: `🔹 OOP = Object-Oriented Programming: organize code around objects that have state (data) and behavior (methods).

📌 4 Pillars of OOP:

1. ENCAPSULATION:
   • Bundle data + methods in a class
   • Control access via access specifiers (private, protected, public)
   • Private data + public getters/setters = data hiding
   class BankAccount {
     private: double balance;
     public: void deposit(double amt) { balance += amt; }
   };

2. INHERITANCE:
   • Derive new class from existing class
   • Promotes code reuse
   class Animal { public: void eat() {...} };
   class Dog : public Animal { public: void bark() {...} };
   Types: Single, Multiple, Multilevel, Hierarchical, Hybrid

3. POLYMORPHISM:
   • Same interface, different behavior
   • Compile-time: function overloading, operator overloading
   • Run-time: virtual functions (dynamic dispatch)
   animal_ptr->makeSound(); // calls correct method based on actual type

4. ABSTRACTION:
   • Hide implementation details, show only interface
   • Abstract class (has pure virtual functions)
   • Interfaces (all pure virtual in C++ = abstract class)

📌 C++ Access Specifiers:
  private   → accessible only within the class
  protected → accessible within class + derived classes
  public    → accessible anywhere

📌 C++ Basic Syntax:
  class Dog {
  private:
    string name;
  public:
    Dog(string n) : name(n) {}     // constructor
    void bark() { cout << name << " says Woof!"; }
    ~Dog() {}                      // destructor
  };

🧠 Mnemonic: APIE = Abstraction, Polymorphism, Inheritance, Encapsulation`,
    },
    {
      title: "📘 Lesson 2 – Constructors, Destructors & this Pointer",
      body: `📌 Constructors:
  Default constructor: no parameters (created automatically if none defined)
  Parameterized constructor: takes arguments
  Copy constructor: Dog(const Dog& other) { name = other.name; }
  Move constructor (C++11): Dog(Dog&& other) { name = move(other.name); }

📌 Constructor Initialization List (preferred):
  Dog(string n, int a) : name(n), age(a) {}  // more efficient than assignment in body

📌 Destructor:
  ~Dog() { /* cleanup: delete heap memory */ }
  Called when object goes out of scope or is deleted
  ONLY ONE destructor per class, no parameters

📌 Copy vs Deep Copy:
  Default copy constructor: SHALLOW copy (copies pointer values, not pointed-to data)
  Problem: both objects point to same memory → double free!
  Solution: define copy constructor that allocates new memory (DEEP copy)

📌 Rule of Three (before C++11):
  If you define one of: destructor, copy constructor, copy assignment operator
  → Define ALL THREE

📌 Rule of Five (C++11+):
  Also define: move constructor, move assignment operator

📌 this Pointer:
  • Implicit pointer inside non-static member functions
  • Points to the current object
  • Use to distinguish member from parameter with same name
  • Return *this for method chaining
  Dog& setName(string name) { this->name = name; return *this; }

📌 Static Members:
  static int count; → shared across all objects
  Class::count → accessed without object
  static void method() → no this pointer

🧠 Cheat:
Constructor = initialize object | Destructor = cleanup
Shallow copy = danger with pointers | Deep copy = safe
Rule of 3/5: if you define one special function, define them all!`,
    },
  ],
  questions: [
    { q: "Which OOP pillar hides data using access specifiers?", options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"], answer: 2 },
    { q: "Runtime polymorphism in C++ is achieved through:", options: ["Function overloading", "Operator overloading", "Virtual functions", "Templates"], answer: 2 },
    { q: "Destructor in C++ is called:", options: ["At program start", "When object goes out of scope or is deleted", "When constructor fails", "Explicitly only"], answer: 1 },
    { q: "Shallow copy vs deep copy: shallow copy:", options: ["Copies all data deeply", "Copies pointer value only (not pointed-to data)", "Creates new memory", "Is always safe"], answer: 1 },
    { q: "this pointer refers to:", options: ["The class", "The base class", "The current object instance", "A static member"], answer: 2 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (OOP C++ Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "Default access specifier for class members in C++ is:", options: ["public", "private", "protected", "internal"], answer: 1 },
        { q: "Pure virtual function makes a class:", options: ["Final", "Abstract (cannot be instantiated)", "Template", "Static"], answer: 1 },
        { q: "Method overriding uses virtual + override: virtual ensures:", options: ["Compile-time resolution", "Runtime (dynamic) dispatch via vtable", "Static dispatch", "No dispatch"], answer: 1 },
        { q: "Constructor initialization list is preferred over body assignment for:", options: ["All cases", "Const members and references (cannot be assigned in body)", "Static members", "Virtual functions"], answer: 1 },
        { q: "Multiple inheritance in C++ can cause:", options: ["Faster execution", "Diamond problem (ambiguous base class)", "No issues ever", "Always disallowed"], answer: 1 },
        { q: "virtual destructor is important when:", options: ["Always", "Base pointer deletes derived object (prevents leak)", "Static objects only", "Never needed"], answer: 1 },
        { q: "Friend function in C++:", options: ["Is a member function", "Non-member function with access to private members", "Inherits from class", "Is static always"], answer: 1 },
        { q: "operator overloading allows:", options: ["Any operator for any purpose", "Custom behavior for operators on user-defined types", "Overriding = operator only", "Adding new operators"], answer: 1 },
        { q: "static member function:", options: ["Has this pointer", "Belongs to class, not object; no this pointer", "Cannot access static data", "Same as regular member"], answer: 1 },
        { q: "Rule of Five in C++11 extends Rule of Three by adding:", options: ["Virtual destructor", "Move constructor and move assignment operator", "Copy constructor", "Default constructor"], answer: 1 },
        { q: "Abstraction is achieved in C++ using:", options: ["struct only", "Abstract class (with pure virtual functions)", "Template only", "Namespace"], answer: 1 },
        { q: "Which is NOT a type of constructor?", options: ["Default", "Copy", "Virtual constructor", "Move"], answer: 2 },
        { q: "protected access allows access from:", options: ["Anywhere", "Class + derived classes only", "Same file only", "Class only (like private)"], answer: 1 },
        { q: "Object slicing occurs when:", options: ["Object too large for memory", "Derived object assigned to base object (derived part lost)", "Virtual function called", "Constructor fails"], answer: 1 },
        { q: "Encapsulation benefits include:", options: ["Faster code only", "Data hiding + controlled access + easier maintenance", "More memory usage", "Slower compilation"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced C++ Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "vtable (virtual table) is used for:", options: ["Static member storage", "Runtime polymorphism dispatch (pointer to virtual functions)", "Template instantiation", "Memory allocation"], answer: 1 },
        { q: "Diamond problem solution in C++:", options: ["Multiple inheritance ban", "Virtual inheritance (class B : virtual public A)", "Using interfaces only", "Using templates"], answer: 1 },
        { q: "RTTI (Run-Time Type Information): dynamic_cast<> does:", options: ["Compile-time type check", "Safe runtime downcast (returns NULL on failure)", "static_cast equivalent", "C-style cast"], answer: 1 },
        { q: "Move semantics (C++11) avoid:", options: ["Deep copies by transferring ownership", "Shallow copies", "All copies", "Stack allocation"], answer: 0 },
        { q: "std::unique_ptr provides:", options: ["Shared ownership", "Exclusive ownership, auto-deleted when out of scope", "Manual delete required", "Thread safety"], answer: 1 },
        { q: "RAII (Resource Acquisition Is Initialization) means:", options: ["Initialize all variables", "Acquire resources in constructor, release in destructor", "Only for I/O resources", "Smart pointer only"], answer: 1 },
        { q: "Template specialization allows:", options: ["Only one template version", "Custom implementation for specific type(s)", "Runtime selection", "Inheritance bypass"], answer: 1 },
        { q: "std::shared_ptr uses:", options: ["Manual reference counting", "Automatic reference counting (deletes when count=0)", "Garbage collection", "unique ownership"], answer: 1 },
        { q: "noexcept specifier in C++11 tells compiler:", options: ["Function can throw", "Function will NOT throw exceptions (enables optimizations)", "No parameters", "No return"], answer: 1 },
        { q: "Curiously Recurring Template Pattern (CRTP) provides:", options: ["Runtime polymorphism", "Static (compile-time) polymorphism without vtable overhead", "Diamond problem fix", "RAII"], answer: 1 },
      ]
    }
  ]
};

export const OOP_ADVANCED_TOPIC = {
  id: "oop-advanced",
  name: "Advanced C++: Templates, STL & Memory",
  lessons: ["Templates & Generic Programming", "STL Containers", "Smart Pointers", "Exception Handling"],
  lessonContent: [
    {
      title: "📘 Lesson 1 – Templates & STL",
      body: `📌 Templates:
Function template:
  template<typename T>
  T max(T a, T b) { return a > b ? a : b; }
  max(3, 5); max(3.14, 2.72);  // auto-deduced

Class template:
  template<typename T>
  class Stack { T data[100]; int top; ... };
  Stack<int> s; Stack<string> ss;

Partial specialization: specialize for specific cases
  template<typename T> class MyClass<T*> { ... };  // for any pointer type

📌 STL (Standard Template Library):

Sequence Containers:
  vector<int> v = {1,2,3}; v.push_back(4); v[i]; v.size();
  list<int>: doubly linked list, O(1) insert/delete, O(n) access
  deque<int>: double-ended queue, O(1) front+back operations
  array<int,5>: fixed-size array wrapper

Associative Containers:
  map<key,val>: sorted by key, O(log n) — Red-Black tree
  unordered_map<key,val>: hash table, O(1) avg
  set<T>: unique sorted elements, O(log n)
  unordered_set<T>: hash set, O(1) avg
  multimap / multiset: allow duplicates

Container Adapters:
  stack<T>: LIFO (uses deque by default)
  queue<T>: FIFO
  priority_queue<T>: max-heap by default

📌 Iterators:
  for(auto it = v.begin(); it != v.end(); ++it) cout << *it;
  Range-based for: for(auto& x : v) { ... }

📌 STL Algorithms (algorithm header):
  sort(v.begin(), v.end());
  sort(v.begin(), v.end(), greater<int>());  // descending
  find(v.begin(), v.end(), val) → iterator
  count(v.begin(), v.end(), val)
  binary_search(v.begin(), v.end(), val) → bool
  lower_bound / upper_bound
  reverse(v.begin(), v.end())
  accumulate(v.begin(), v.end(), 0)  // sum

🧠 Cheat: vector=dynamic array | map=sorted | unordered_map=hash O(1)
priority_queue=heap | stack=LIFO | queue=FIFO`,
    },
    {
      title: "📘 Lesson 2 – Smart Pointers & Exception Handling",
      body: `📌 Smart Pointers (memory header):
unique_ptr<T>:
  • Exclusive ownership, auto-deleted
  • auto ptr = make_unique<Dog>("Rex");
  • Cannot be copied, only moved

shared_ptr<T>:
  • Shared ownership with reference counting
  • auto p = make_shared<Dog>("Rex");
  • Deleted when last shared_ptr destroyed
  • Circular reference → memory leak → use weak_ptr

weak_ptr<T>:
  • Non-owning reference to shared_ptr
  • Must lock() to use (returns shared_ptr, empty if expired)
  • Breaks circular references

📌 RAII (Resource Acquisition Is Initialization):
  Acquire in constructor, release in destructor
  Smart pointers, file handles (RAII wrappers), mutex locks
  Guarantees resources released even on exception

📌 Exception Handling:
  try {
    throw runtime_error("Something went wrong");
  } catch(const runtime_error& e) {
    cout << e.what();
  } catch(const exception& e) {
    // catch all std exceptions
  } catch(...) {
    // catch anything
  }

📌 Exception Classes (stdexcept):
  exception → runtime_error, logic_error
  logic_error → invalid_argument, out_of_range, length_error
  runtime_error → overflow_error, underflow_error, range_error

📌 noexcept:
  void f() noexcept { ... }  // compiler optimizations, terminates if exception thrown

📌 Stack unwinding:
  When exception thrown, destructors of local objects called (RAII guaranteed cleanup)

📌 Lambda Expressions (C++11):
  auto add = [](int a, int b) { return a + b; };
  auto addX = [x](int a) { return a + x; };  // capture x by value
  auto addXref = [&x](int a) { x++; return a; };  // capture x by reference

🧠 Cheat:
unique_ptr = sole ownership | shared_ptr = shared + ref count
weak_ptr = no ownership (break cycles)
Lambda: [captures](params){ body }`,
    },
  ],
  questions: [
    { q: "std::vector push_back() amortized time complexity?", options: ["O(n)", "O(log n)", "O(1) amortized", "O(n²)"], answer: 2 },
    { q: "std::map internally uses:", options: ["Hash table", "Red-Black tree (sorted)", "AVL tree", "Skip list"], answer: 1 },
    { q: "unique_ptr cannot be:", options: ["Moved", "Dereferenced", "Copied", "Created with make_unique"], answer: 2 },
    { q: "shared_ptr deletes object when:", options: ["First shared_ptr destroyed", "All shared_ptrs to it are destroyed (ref count = 0)", "Manually called", "Out of scope always"], answer: 1 },
    { q: "Stack unwinding on exception ensures:", options: ["Program crashes", "Destructors of local objects are called", "Memory leak", "Exception ignored"], answer: 1 },
  ],
  practiceSets: [
    {
      label: "🟡 Medium – 15 Questions (C++ STL Pattern)",
      difficulty: "Medium",
      questions: [
        { q: "vector vs list: vector better for:", options: ["Frequent middle insert/delete", "Random access + cache performance", "Large object storage", "Thread safety"], answer: 1 },
        { q: "priority_queue<int> default is:", options: ["Min heap", "Max heap", "Sorted order", "FIFO"], answer: 1 },
        { q: "unordered_map vs map: unordered_map is:", options: ["Always faster", "O(1) avg but unordered | map O(log n) but sorted", "More memory efficient", "Better for range queries"], answer: 1 },
        { q: "std::sort uses:", options: ["Merge sort only", "QuickSort / Introsort (hybrid)", "Heap sort only", "Bubble sort"], answer: 1 },
        { q: "lower_bound(v.begin(), v.end(), x) returns iterator to:", options: ["Last element < x", "First element >= x", "First element > x", "x itself"], answer: 1 },
        { q: "Lambda capture [=] captures all local variables by:", options: ["Reference", "Value (copy)", "Move", "Pointer"], answer: 1 },
        { q: "emplace_back() vs push_back(): emplace_back:", options: ["Same", "Constructs in-place (no copy/move for complex objects)", "Always faster", "Only for primitives"], answer: 1 },
        { q: "std::string::find() returns string::npos when:", options: ["Found at end", "Substring not found", "Empty string", "Case mismatch"], answer: 1 },
        { q: "auto keyword in C++11:", options: ["Makes variable dynamic", "Type deduced by compiler at compile-time", "Same as void*", "Only for templates"], answer: 1 },
        { q: "range-based for with reference (for auto& x : v) is better because:", options: ["Same as value", "Avoids copying elements", "Required for const", "Only for strings"], answer: 1 },
        { q: "std::pair<int,string> p = {1, 'Alice'}; access first?", options: ["p[0]", "p.first", "p.key", "p.get<0>()"], answer: 1 },
        { q: "Circular reference with shared_ptr is broken using:", options: ["unique_ptr", "weak_ptr", "raw pointer", "shared_ptr::reset()"], answer: 1 },
        { q: "multimap allows:", options: ["Only unique keys", "Duplicate keys (multiple values per key)", "Unsorted keys", "Hash-based storage"], answer: 1 },
        { q: "std::move() converts lvalue to:", options: ["rvalue reference (enables move semantics)", "Copy", "Reference", "Pointer"], answer: 0 },
        { q: "noexcept function if it throws:", options: ["Returns error code", "Calls std::terminate()", "Continues execution", "Calls catch block"], answer: 1 },
      ]
    },
    {
      label: "🔴 Expert – 10 Questions (Advanced C++ Pattern)",
      difficulty: "Hard",
      questions: [
        { q: "CRTP (Curiously Recurring Template Pattern) simulates:", options: ["Multiple inheritance", "Static polymorphism (compile-time) without vtable", "Diamond pattern", "RAII"], answer: 1 },
        { q: "std::variant (C++17) is a type-safe:", options: ["Array", "Union alternative", "Smart pointer", "Container"], answer: 1 },
        { q: "Structured bindings (C++17): auto [a, b] = myPair; allows:", options: ["Only for pairs", "Decomposing structs/tuples/pairs into named variables", "C++11 feature", "Only for arrays"], answer: 1 },
        { q: "Concepts (C++20) are used to:", options: ["Runtime type checks", "Constrain template parameters at compile-time", "Replace virtual functions", "Replace RTTI"], answer: 1 },
        { q: "std::optional<T> represents:", options: ["Nullable pointer", "Value that may or may not be present (better than null pointer)", "Smart pointer", "Weak reference"], answer: 1 },
        { q: "Perfect forwarding in templates uses:", options: ["std::copy()", "std::forward<T>() with forwarding reference (T&&)", "std::move() always", "Template specialization"], answer: 1 },
        { q: "Memory order std::memory_order_relaxed vs acquire-release:", options: ["Same", "Relaxed has no sync; acquire-release provides happens-before", "Relaxed is safer", "No difference on x86"], answer: 1 },
        { q: "SFINAE (Substitution Failure Is Not An Error) allows:", options: ["Runtime error suppression", "Compile-time template overload selection based on type traits", "Exception handling", "Lazy evaluation"], answer: 1 },
        { q: "Coroutines in C++20 support:", options: ["Multi-threading only", "Suspendable functions (generators, async/await pattern)", "RAII only", "Template specialization"], answer: 1 },
        { q: "if constexpr (C++17) evaluates condition at:", options: ["Runtime", "Compile-time (eliminates dead branches)", "Link-time", "Template instantiation only"], answer: 1 },
      ]
    }
  ]
};

export const C_MOCK_1 = {
  id: "c-mock1", label: "C/C++ Mock Test 1",
  company: "TCS / Infosys / Wipro Pattern", duration: 25, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "sizeof(char) is:", options: ["2 bytes", "1 byte", "4 bytes", "Depends on platform"], answer: 1 },
    { id: 2, q: "*ptr gives:", options: ["Address of ptr", "Value at address ptr points to", "NULL", "Size of ptr"], answer: 1 },
    { id: 3, q: "4 pillars of OOP:", options: ["Encap, Inherit, Poly, Abstract", "Encap, Struct, Inherit, Method", "Class, Object, Method, Data", "None above"], answer: 0 },
    { id: 4, q: "virtual function enables:", options: ["Compile-time poly", "Runtime poly", "Template poly", "Static poly"], answer: 1 },
    { id: 5, q: "Destructor takes:", options: ["One parameter", "Multiple parameters", "No parameters", "Return type"], answer: 2 },
    { id: 6, q: "malloc() returns:", options: ["int*", "void*", "NULL always", "char*"], answer: 1 },
    { id: 7, q: "strcmp equal strings returns:", options: ["1", "-1", "0", "true"], answer: 2 },
    { id: 8, q: "STL vector random access time:", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2 },
    { id: 9, q: "unique_ptr cannot be:", options: ["Moved", "Dereferenced", "Copied", "Reset"], answer: 2 },
    { id: 10, q: "Stack unwinding on exception:", options: ["Memory leaks", "Destructors called for local objects", "Program crashes", "Exception ignored"], answer: 1 },
    { id: 11, q: "i++ returns:", options: ["New value after increment", "Original value before increment", "0", "Error"], answer: 1 },
    { id: 12, q: "struct vs class in C++:", options: ["Completely different", "Default access: struct=public, class=private", "struct cannot have methods", "class cannot inherit"], answer: 1 },
    { id: 13, q: "Abstract class in C++ has:", options: ["No virtual functions", "At least one pure virtual function", "No constructors", "Private only members"], answer: 1 },
    { id: 14, q: "x & (x-1) clears:", options: ["All bits", "Highest set bit", "Lowest set bit", "All zeros"], answer: 2 },
    { id: 15, q: "std::map stores keys in:", options: ["Insertion order", "Hash order", "Sorted order", "Random order"], answer: 2 },
    { id: 16, q: "Default copy constructor does:", options: ["Deep copy", "Shallow copy (member-by-member)", "Move", "Nothing"], answer: 1 },
    { id: 17, q: "this pointer is:", options: ["Global variable", "Implicit pointer to current object", "Pointer to class", "Static member"], answer: 1 },
    { id: 18, q: "Template function allows:", options: ["Runtime type selection", "Compile-time generic programming", "Dynamic binding", "RTTI"], answer: 1 },
    { id: 19, q: "shared_ptr ref count drops to 0:", options: ["After first destruction", "When all shared_ptrs to object destroyed", "After move", "On reset() only"], answer: 1 },
    { id: 20, q: "free(NULL) in C:", options: ["Crashes", "Undefined behavior", "Safe (does nothing)", "Memory leak"], answer: 2 },
  ]
};
export const C_MOCK_2 = {
  id: "c-mock2", label: "C/C++ Mock Test 2",
  company: "Accenture / Cognizant Pattern", duration: 30, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "Diamond problem in C++ caused by:", options: ["Multiple templates", "Multiple inheritance with common base", "Virtual functions", "Operator overloading"], answer: 1 },
    { id: 2, q: "Solution to diamond problem:", options: ["Avoid inheritance", "Virtual inheritance", "Multiple destructors", "Private inheritance"], answer: 1 },
    { id: 3, q: "priority_queue default in C++ is:", options: ["Min-heap", "Max-heap", "FIFO", "LIFO"], answer: 1 },
    { id: 4, q: "emplace_back vs push_back:", options: ["Same", "emplace_back constructs in-place (no extra copy)", "push_back faster", "emplace_back only for primitives"], answer: 1 },
    { id: 5, q: "Lambda [&x] captures x by:", options: ["Value", "Reference", "Move", "Pointer"], answer: 1 },
    { id: 6, q: "Rule of Three: if you define destructor, also define:", options: ["Virtual methods", "Copy constructor + copy assignment", "Static methods", "Templates"], answer: 1 },
    { id: 7, q: "weak_ptr prevents:", options: ["Memory allocation", "Circular reference memory leak", "Double free", "NULL dereference"], answer: 1 },
    { id: 8, q: "RAII means:", options: ["Acquire on demand", "Acquire in constructor, release in destructor", "Runtime resource check", "Random allocation"], answer: 1 },
    { id: 9, q: "lower_bound returns iterator to:", options: ["First element < x", "First element >= x", "Last element <= x", "x exactly"], answer: 1 },
    { id: 10, q: "Virtual destructor needed when:", options: ["Always", "Base pointer may delete derived object", "Template class", "Static members exist"], answer: 1 },
    { id: 11, q: "Object slicing occurs when:", options: ["Object too large", "Derived assigned to base (derived part cut off)", "Virtual function", "Pointer cast"], answer: 1 },
    { id: 12, q: "static class member:", options: ["One per object", "Shared across all objects", "Cannot be initialized", "Always public"], answer: 1 },
    { id: 13, q: "dynamic_cast<> returns NULL when:", options: ["Cast is valid", "Cast fails (object not of target type)", "Always returns NULL", "Static cast fails"], answer: 1 },
    { id: 14, q: "volatile variable tells compiler:", options: ["Constant value", "Don't cache/optimize, may change externally", "Thread safe", "Static storage"], answer: 1 },
    { id: 15, q: "Function pointer for int fn(int,int):", options: ["int *f(int,int)", "int (*f)(int,int)", "int f*(int,int)", "(*int)f"], answer: 1 },
    { id: 16, q: "unordered_map worst case time:", options: ["O(1)", "O(log n)", "O(n) (hash collision)", "O(n²)"], answer: 2 },
    { id: 17, q: "std::pair first and second accessed by:", options: ["p[0] and p[1]", "p.first and p.second", "p.key and p.val", "get<0> only"], answer: 1 },
    { id: 18, q: "noexcept function that throws:", options: ["Returns error", "Calls std::terminate()", "Silently caught", "Goes to catch(...)"], answer: 1 },
    { id: 19, q: "Structured binding auto [a,b] = pair is:", options: ["C++11", "C++14", "C++17", "C++20"], answer: 2 },
    { id: 20, q: "Memory leak with shared_ptr occurs due to:", options: ["Too many copies", "Circular references", "Wrong type", "Stack overflow"], answer: 1 },
  ]
};
export const C_MOCK_3 = {
  id: "c-mock3", label: "C/C++ Mock Test 3",
  company: "Google / Advanced C++ Pattern", duration: 35, totalQuestions: 20, passingScore: 70,
  questions: [
    { id: 1, q: "vtable is used for:", options: ["Static member storage", "Runtime polymorphism dispatch", "Template storage", "Memory allocation"], answer: 1 },
    { id: 2, q: "CRTP provides:", options: ["Runtime polymorphism", "Static polymorphism without vtable overhead", "Diamond fix", "RAII"], answer: 1 },
    { id: 3, q: "std::variant (C++17) is:", options: ["Array type", "Type-safe union alternative", "Smart pointer", "Container"], answer: 1 },
    { id: 4, q: "Concepts (C++20) constrain:", options: ["Runtime values", "Template parameters at compile-time", "Virtual functions", "Memory"], answer: 1 },
    { id: 5, q: "if constexpr evaluates at:", options: ["Runtime", "Compile-time", "Link-time", "Dynamic dispatch"], answer: 1 },
    { id: 6, q: "Perfect forwarding uses:", options: ["std::copy()", "std::forward<T>() with T&&", "std::move() always", "Template spec"], answer: 1 },
    { id: 7, q: "SFINAE allows:", options: ["Runtime error suppression", "Compile-time template overload selection", "Exception handling", "Lazy eval"], answer: 1 },
    { id: 8, q: "std::optional<T> represents:", options: ["Nullable pointer", "Value that may or may not exist", "Smart pointer", "Weak reference"], answer: 1 },
    { id: 9, q: "memory_order_relaxed provides:", options: ["Strong synchronization", "No ordering guarantees (only atomicity)", "Acquire semantics", "Release semantics"], answer: 1 },
    { id: 10, q: "BSS segment contains:", options: ["Code", "Initialized globals", "Uninitialized globals/static vars", "Stack"], answer: 2 },
    { id: 11, q: "alloca() allocates on:", options: ["Heap", "Stack (freed on function return)", "BSS", "Data"], answer: 1 },
    { id: 12, q: "restrict keyword hints compiler:", options: ["const pointer", "No aliasing of this pointer", "Thread-safe", "Atomic"], answer: 1 },
    { id: 13, q: "Coroutines C++20 support:", options: ["Multithreading only", "Suspendable functions (async/generators)", "RAII only", "Templates only"], answer: 1 },
    { id: 14, q: "VLA (C99) variable-length array stored on:", options: ["Heap", "Stack", "BSS", "Data"], answer: 1 },
    { id: 15, q: "Pointer aliasing strict rule: char* can alias:", options: ["Nothing", "Any type (char is exception)", "Only char", "Only same type"], answer: 1 },
    { id: 16, q: "C11 _Atomic provides:", options: ["const", "Atomic operations for lock-free", "volatile", "restrict"], answer: 1 },
    { id: 17, q: "Compound literal C99 (int[]){1,2,3} creates:", options: ["Named array", "Temporary array", "Heap array", "Static array"], answer: 1 },
    { id: 18, q: "Reentrant function is safe to:", options: ["Call from any process", "Call recursively or from multiple threads", "Call with NULL", "Call without return"], answer: 1 },
    { id: 19, q: "mmap() maps:", options: ["File to disk", "File to virtual address space", "File to heap", "File to registers"], answer: 1 },
    { id: 20, q: "POSIX: pthread_mutex_lock() in signal handler is:", options: ["Safe always", "Unsafe (can cause deadlock)", "Required", "Optional"], answer: 1 },
  ]
};
export const ALL_C_MOCK_TESTS = [C_MOCK_1, C_MOCK_2, C_MOCK_3];
export const C_CURRICULUM = [C_BASICS_TOPIC, C_ARRAYS_STRINGS_TOPIC];
export const OOP_CURRICULUM = [OOP_INTRO_TOPIC, OOP_ADVANCED_TOPIC];