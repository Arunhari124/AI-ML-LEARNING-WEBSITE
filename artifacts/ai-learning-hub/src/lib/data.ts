export type Level = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: Level;
  duration: string;
  lessons: number;
  topics: string[];
  overview: string;
  objectives: string[];
  theoryNotes: string;
  practiceExercises: { title: string; description: string }[];
  quiz: QuizQuestion[];
  resources: { title: string; url: string; type: string }[];
  order: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  level: Level;
  techStack: string[];
  features: string[];
  tips: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: "Book" | "Documentation" | "YouTube" | "Research Paper" | "Cheat Sheet";
  url: string;
  tags: string[];
}

export const COURSES: Course[] = [
  {
    id: "python-basics",
    title: "Python Basics",
    description: "Start your Python journey with variables, data types, loops, and functions.",
    level: "Beginner",
    duration: "5 hours",
    lessons: 12,
    order: 1,
    topics: ["Variables & Data Types", "Control Flow", "Functions", "Lists & Tuples", "Dictionaries", "File I/O"],
    overview: "Python Basics is your entry point into programming. You'll learn the core building blocks of Python — the world's most popular programming language for AI and data science.",
    objectives: [
      "Write and run Python programs from scratch",
      "Understand variables, data types, and operators",
      "Use conditionals, loops, and functions",
      "Work with lists, tuples, and dictionaries",
      "Read and write files in Python"
    ],
    theoryNotes: `# Python Basics

## Variables and Data Types
Python uses dynamic typing — you don't declare types explicitly.

\`\`\`python
name = "Alice"       # str
age = 25             # int
score = 98.5         # float
is_active = True     # bool
\`\`\`

## Control Flow
\`\`\`python
if age >= 18:
    print("Adult")
elif age >= 13:
    print("Teenager")
else:
    print("Child")
\`\`\`

## Loops
\`\`\`python
for i in range(5):
    print(i)

while condition:
    do_something()
\`\`\`

## Functions
\`\`\`python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Bob"))
\`\`\``,
    practiceExercises: [
      { title: "FizzBuzz", description: "Print numbers 1-100. For multiples of 3 print Fizz, for 5 print Buzz, for both print FizzBuzz." },
      { title: "Fibonacci Sequence", description: "Write a function that returns the nth Fibonacci number." },
      { title: "Word Counter", description: "Count the frequency of each word in a given string." }
    ],
    quiz: [
      { id: "pb-q1", question: "What is the output of: print(type(3.14))?", options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'double'>"], correctIndex: 1, explanation: "3.14 is a floating-point number, so its type is float." },
      { id: "pb-q2", question: "Which of these creates an empty dictionary?", options: ["[]", "()", "{}", "set()"], correctIndex: 2, explanation: "{} creates an empty dict. [] is a list, () is a tuple, set() is a set." },
      { id: "pb-q3", question: "What does range(2, 10, 3) produce?", options: ["[2, 5, 8]", "[2, 3, 4, 5, 6, 7, 8, 9, 10]", "[2, 5, 8, 11]", "[3, 6, 9]"], correctIndex: 0, explanation: "range(start, stop, step) starts at 2, stops before 10, stepping by 3: 2, 5, 8." },
      { id: "pb-q4", question: "How do you define a function in Python?", options: ["function myFunc():", "def myFunc():", "func myFunc():", "define myFunc():"], correctIndex: 1, explanation: "Python uses the 'def' keyword to define functions." },
      { id: "pb-q5", question: "What is the result of 'hello'[1:4]?", options: ["hel", "ell", "ello", "hell"], correctIndex: 1, explanation: "String slicing [1:4] returns characters at indices 1, 2, 3 — which is 'ell'." }
    ],
    resources: [
      { title: "Python Official Docs", url: "https://docs.python.org/3/", type: "Documentation" },
      { title: "Python Crash Course (Book)", url: "https://nostarch.com/pythoncrashcourse2e", type: "Book" },
      { title: "CS50P - Harvard Python", url: "https://cs50.harvard.edu/python/", type: "Course" }
    ]
  },
  {
    id: "python-intermediate",
    title: "Python Intermediate",
    description: "Level up with comprehensions, decorators, generators, and modules.",
    level: "Beginner",
    duration: "6 hours",
    lessons: 14,
    order: 2,
    topics: ["List/Dict/Set Comprehensions", "Decorators", "Generators", "Context Managers", "Modules & Packages", "Error Handling"],
    overview: "Build on your Python fundamentals with powerful intermediate concepts that professional developers use daily.",
    objectives: [
      "Use list, dict, and set comprehensions fluently",
      "Write and apply decorators",
      "Create memory-efficient generators",
      "Handle exceptions properly",
      "Organize code into modules and packages"
    ],
    theoryNotes: `# Python Intermediate

## Comprehensions
\`\`\`python
squares = [x**2 for x in range(10)]
evens = {x for x in range(20) if x % 2 == 0}
word_len = {word: len(word) for word in ["hello", "world"]}
\`\`\`

## Decorators
\`\`\`python
def timer(func):
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        print(f"Took {time.time() - start:.3f}s")
        return result
    return wrapper

@timer
def slow_function():
    time.sleep(1)
\`\`\`

## Generators
\`\`\`python
def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b
\`\`\``,
    practiceExercises: [
      { title: "Custom Decorator", description: "Write a @retry(n) decorator that retries a function n times on failure." },
      { title: "Infinite Counter", description: "Create a generator that yields even numbers indefinitely." },
      { title: "Module Builder", description: "Organize a set of math utility functions into a module with proper __all__." }
    ],
    quiz: [
      { id: "pi-q1", question: "What does a generator function use instead of 'return'?", options: ["yield", "send", "next", "emit"], correctIndex: 0, explanation: "Generators use 'yield' to produce values lazily." },
      { id: "pi-q2", question: "What is the output of [x*2 for x in range(3)]?", options: ["[0, 1, 2]", "[2, 4, 6]", "[0, 2, 4]", "[1, 2, 3]"], correctIndex: 2, explanation: "range(3) gives 0,1,2 — multiplied by 2: [0, 2, 4]." },
      { id: "pi-q3", question: "Which keyword is used in a 'with' statement to define a context manager?", options: ["__context__", "__enter__/__exit__", "__with__", "__manage__"], correctIndex: 1, explanation: "Context managers implement __enter__ and __exit__ magic methods." },
      { id: "pi-q4", question: "What does @property do?", options: ["Creates a static method", "Converts a method to a read-only attribute", "Adds type hints", "Marks a class variable"], correctIndex: 1, explanation: "@property lets you access a method like an attribute without calling it with ()." },
      { id: "pi-q5", question: "Which statement catches all exceptions?", options: ["except Exception:", "except Error:", "except All:", "except *:"], correctIndex: 0, explanation: "'except Exception:' catches all non-system-exit exceptions." }
    ],
    resources: [
      { title: "Real Python - Generators", url: "https://realpython.com/introduction-to-python-generators/", type: "Article" },
      { title: "Python Decorators", url: "https://realpython.com/primer-on-python-decorators/", type: "Article" }
    ]
  },
  {
    id: "oop",
    title: "Object-Oriented Programming",
    description: "Master classes, inheritance, polymorphism, and SOLID principles in Python.",
    level: "Beginner",
    duration: "7 hours",
    lessons: 16,
    order: 3,
    topics: ["Classes & Objects", "Inheritance", "Encapsulation", "Polymorphism", "Abstract Classes", "SOLID Principles"],
    overview: "OOP is the foundation of scalable software design. Learn to model real-world problems as classes and objects.",
    objectives: [
      "Define and instantiate classes",
      "Implement single and multiple inheritance",
      "Use encapsulation and access modifiers",
      "Apply polymorphism effectively",
      "Understand and apply SOLID principles"
    ],
    theoryNotes: `# Object-Oriented Programming

## Classes and Objects
\`\`\`python
class Animal:
    def __init__(self, name, sound):
        self.name = name
        self._sound = sound  # protected

    def speak(self):
        return f"{self.name} says {self._sound}"

dog = Animal("Rex", "Woof")
\`\`\`

## Inheritance
\`\`\`python
class Dog(Animal):
    def fetch(self):
        return f"{self.name} fetches the ball!"

    def speak(self):  # polymorphism
        return super().speak() + "!"
\`\`\`

## Abstract Classes
\`\`\`python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): pass

class Circle(Shape):
    def __init__(self, r): self.r = r
    def area(self): return 3.14 * self.r ** 2
\`\`\``,
    practiceExercises: [
      { title: "Bank Account System", description: "Model a BankAccount class with deposit, withdraw, and balance methods. Add a SavingsAccount subclass with interest." },
      { title: "Shape Hierarchy", description: "Create an abstract Shape class with area/perimeter, then implement Circle, Rectangle, Triangle." },
      { title: "Library System", description: "Build a Library system with Book, Member, and Loan classes using proper encapsulation." }
    ],
    quiz: [
      { id: "oop-q1", question: "What does 'self' refer to in a class method?", options: ["The class itself", "The parent class", "The current instance", "The module"], correctIndex: 2, explanation: "'self' is a reference to the current object instance." },
      { id: "oop-q2", question: "Which method is called when an object is created?", options: ["__start__", "__create__", "__new__", "__init__"], correctIndex: 3, explanation: "__init__ is the constructor called when an object is instantiated." },
      { id: "oop-q3", question: "What is method overriding?", options: ["Calling a method from a parent class", "Redefining a parent method in a child class", "Adding extra parameters to a method", "Making a method private"], correctIndex: 1, explanation: "Overriding means redefining a parent class's method in the child class." },
      { id: "oop-q4", question: "What does @staticmethod mean?", options: ["A method that can't be changed", "A method that belongs to the class, not an instance", "A method that is called once", "A private method"], correctIndex: 1, explanation: "Static methods don't receive self or cls — they belong to the class namespace." },
      { id: "oop-q5", question: "What is encapsulation?", options: ["Inheriting from multiple classes", "Hiding internal state and exposing only what's needed", "Running multiple methods at once", "Converting one type to another"], correctIndex: 1, explanation: "Encapsulation bundles data and methods and controls access to internal state." }
    ],
    resources: [
      { title: "Python OOP Tutorial", url: "https://realpython.com/python3-object-oriented-programming/", type: "Article" }
    ]
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    description: "Learn arrays, linked lists, trees, graphs, sorting, and searching algorithms.",
    level: "Intermediate",
    duration: "12 hours",
    lessons: 24,
    order: 4,
    topics: ["Arrays & Strings", "Linked Lists", "Stacks & Queues", "Trees & Graphs", "Sorting Algorithms", "Big-O Notation"],
    overview: "DSA is the backbone of technical interviews and efficient programming. Master the tools every serious developer needs.",
    objectives: [
      "Analyze algorithm complexity using Big-O notation",
      "Implement common data structures from scratch",
      "Solve problems with arrays, trees, and graphs",
      "Apply sorting and searching algorithms",
      "Recognize common patterns: two-pointer, sliding window, BFS/DFS"
    ],
    theoryNotes: `# Data Structures & Algorithms

## Big-O Complexity
- O(1) — Constant: array index access
- O(log n) — Logarithmic: binary search
- O(n) — Linear: linear scan
- O(n log n) — Linearithmic: merge sort
- O(n²) — Quadratic: bubble sort

## Binary Search
\`\`\`python
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: left = mid + 1
        else: right = mid - 1
    return -1
\`\`\`

## Binary Tree Traversal
\`\`\`python
def inorder(node):
    if node:
        inorder(node.left)
        print(node.val)
        inorder(node.right)
\`\`\``,
    practiceExercises: [
      { title: "Two Sum", description: "Given an array and target, find two numbers that add up to the target in O(n) time." },
      { title: "Balanced Parentheses", description: "Use a stack to validate balanced parentheses, brackets, and braces." },
      { title: "Level-Order Tree Traversal", description: "Implement BFS to traverse a binary tree level by level." }
    ],
    quiz: [
      { id: "dsa-q1", question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correctIndex: 1, explanation: "Binary search halves the search space each time — O(log n)." },
      { id: "dsa-q2", question: "Which data structure follows LIFO order?", options: ["Queue", "Stack", "Linked List", "Tree"], correctIndex: 1, explanation: "A stack follows Last In, First Out (LIFO) order." },
      { id: "dsa-q3", question: "What is the worst-case time complexity of quicksort?", options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], correctIndex: 2, explanation: "Quicksort degrades to O(n²) when pivot selection is consistently bad (already sorted array with naive pivot)." },
      { id: "dsa-q4", question: "In a hash table, what happens during a collision?", options: ["The key is deleted", "The value is ignored", "Chaining or open addressing handles it", "An error is raised"], correctIndex: 2, explanation: "Collisions are resolved with chaining (linked lists at buckets) or open addressing (probing)." },
      { id: "dsa-q5", question: "Which graph traversal uses a queue?", options: ["DFS", "BFS", "Dijkstra (only)", "Topological sort"], correctIndex: 1, explanation: "Breadth-First Search (BFS) uses a queue to explore neighbors level by level." }
    ],
    resources: [
      { title: "LeetCode", url: "https://leetcode.com", type: "Practice" },
      { title: "NeetCode.io", url: "https://neetcode.io", type: "Course" }
    ]
  },
  {
    id: "git-github",
    title: "Git & GitHub",
    description: "Version control, branching strategies, pull requests, and collaboration workflows.",
    level: "Beginner",
    duration: "3 hours",
    lessons: 8,
    order: 5,
    topics: ["Git Basics", "Branching & Merging", "Remote Repositories", "Pull Requests", "Merge Conflicts", "Git Flow"],
    overview: "Git is the version control system used by virtually every software project. Master it to collaborate effectively and manage your code professionally.",
    objectives: [
      "Initialize and manage a Git repository",
      "Use branches for feature development",
      "Collaborate via GitHub pull requests",
      "Resolve merge conflicts",
      "Follow the Git Flow branching strategy"
    ],
    theoryNotes: `# Git & GitHub

## Core Commands
\`\`\`bash
git init              # Initialize repo
git clone <url>       # Clone remote repo
git add .             # Stage all changes
git commit -m "msg"   # Commit staged changes
git push origin main  # Push to remote
git pull              # Fetch + merge
\`\`\`

## Branching
\`\`\`bash
git checkout -b feature/login  # Create & switch
git merge feature/login        # Merge into current
git branch -d feature/login    # Delete branch
\`\`\`

## Git Flow
- main — production
- develop — integration
- feature/* — new features
- hotfix/* — emergency fixes`,
    practiceExercises: [
      { title: "Open Source Contribution", description: "Fork a GitHub repo, make a change in a branch, and open a pull request." },
      { title: "Conflict Resolution", description: "Create two branches modifying the same file and practice resolving the merge conflict." }
    ],
    quiz: [
      { id: "git-q1", question: "What does 'git stash' do?", options: ["Deletes uncommitted changes", "Temporarily saves uncommitted changes", "Commits changes automatically", "Pushes to remote"], correctIndex: 1, explanation: "git stash temporarily stores uncommitted changes so you can switch branches cleanly." },
      { id: "git-q2", question: "What is a pull request?", options: ["Downloading code from GitHub", "Proposing changes to be merged into a branch", "Cloning a repository", "Pushing local changes"], correctIndex: 1, explanation: "A pull request is a request for your branch to be reviewed and merged into another branch." },
      { id: "git-q3", question: "What does 'git rebase' do?", options: ["Creates a new branch", "Rewrites commit history by moving commits to a new base", "Merges two branches with a merge commit", "Reverts a commit"], correctIndex: 1, explanation: "Rebase moves or combines commits onto a new base commit, creating a linear history." },
      { id: "git-q4", question: "What is the difference between git merge and git rebase?", options: ["No difference", "Merge creates a merge commit; rebase creates linear history", "Rebase is faster", "Merge is for remote, rebase is for local"], correctIndex: 1, explanation: "Merge preserves history with a merge commit; rebase rewrites history for a cleaner linear log." },
      { id: "git-q5", question: "Which command shows the commit history?", options: ["git status", "git history", "git log", "git show"], correctIndex: 2, explanation: "git log shows the commit history of the current branch." }
    ],
    resources: [
      { title: "Pro Git Book", url: "https://git-scm.com/book", type: "Book" },
      { title: "GitHub Docs", url: "https://docs.github.com", type: "Documentation" }
    ]
  },
  {
    id: "sql",
    title: "SQL Databases",
    description: "Query, design, and optimize relational databases using SQL.",
    level: "Beginner",
    duration: "6 hours",
    lessons: 13,
    order: 6,
    topics: ["SELECT & Filtering", "JOINs", "Aggregations", "Subqueries", "Indexes", "Database Design"],
    overview: "SQL is the universal language for working with data. Every data scientist and AI engineer needs strong SQL skills.",
    objectives: [
      "Write SELECT queries with filtering and sorting",
      "Perform multi-table JOINs",
      "Use aggregate functions and GROUP BY",
      "Design normalized database schemas",
      "Optimize queries with indexes"
    ],
    theoryNotes: `# SQL Databases

## Basic Queries
\`\`\`sql
SELECT name, salary FROM employees
WHERE department = 'Engineering'
ORDER BY salary DESC
LIMIT 10;
\`\`\`

## JOINs
\`\`\`sql
SELECT e.name, d.name as dept
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id;
\`\`\`

## Aggregations
\`\`\`sql
SELECT department, COUNT(*) as count,
       AVG(salary) as avg_salary
FROM employees
GROUP BY department
HAVING COUNT(*) > 5;
\`\`\``,
    practiceExercises: [
      { title: "Sales Analysis", description: "Write queries to find total revenue by month, top 5 products, and customer lifetime value." },
      { title: "Schema Design", description: "Design a normalized schema for a simple e-commerce system (users, products, orders, order_items)." }
    ],
    quiz: [
      { id: "sql-q1", question: "What does INNER JOIN return?", options: ["All rows from left table", "All rows from right table", "Only matching rows from both tables", "All rows from both tables"], correctIndex: 2, explanation: "INNER JOIN returns only rows that have matching values in both tables." },
      { id: "sql-q2", question: "Which clause filters groups after GROUP BY?", options: ["WHERE", "HAVING", "FILTER", "WHEN"], correctIndex: 1, explanation: "HAVING filters grouped results (like WHERE but applied after aggregation)." },
      { id: "sql-q3", question: "What is a primary key?", options: ["A key used for encryption", "A unique identifier for each row", "The first column in a table", "A foreign key reference"], correctIndex: 1, explanation: "A primary key uniquely identifies each row in a table and cannot be NULL." },
      { id: "sql-q4", question: "What does NULL mean in SQL?", options: ["Zero", "Empty string", "Unknown or missing value", "False"], correctIndex: 2, explanation: "NULL represents an unknown or missing value — it is not equal to 0 or empty string." },
      { id: "sql-q5", question: "What does an INDEX do?", options: ["Adds a new column", "Creates a backup", "Speeds up query lookups at the cost of write speed", "Enforces uniqueness only"], correctIndex: 2, explanation: "Indexes speed up SELECT queries but slightly slow down INSERT/UPDATE/DELETE." }
    ],
    resources: [
      { title: "SQLZoo", url: "https://sqlzoo.net", type: "Practice" },
      { title: "PostgreSQL Docs", url: "https://www.postgresql.org/docs/", type: "Documentation" }
    ]
  },
  {
    id: "numpy",
    title: "NumPy",
    description: "Numerical computing with N-dimensional arrays, broadcasting, and linear algebra.",
    level: "Intermediate",
    duration: "4 hours",
    lessons: 10,
    order: 7,
    topics: ["Arrays & Indexing", "Broadcasting", "Linear Algebra", "Random Module", "Vectorization", "Performance"],
    overview: "NumPy is the foundation of scientific computing in Python. It powers Pandas, Scikit-Learn, and TensorFlow under the hood.",
    objectives: [
      "Create and manipulate N-dimensional arrays",
      "Use broadcasting for efficient operations",
      "Perform matrix operations and linear algebra",
      "Vectorize code to avoid slow loops",
      "Generate random data for simulations"
    ],
    theoryNotes: `# NumPy

## Creating Arrays
\`\`\`python
import numpy as np

a = np.array([1, 2, 3])
b = np.zeros((3, 4))
c = np.random.randn(100, 2)
d = np.arange(0, 10, 0.5)
\`\`\`

## Indexing & Slicing
\`\`\`python
a[1:3]          # slice
a[a > 2]        # boolean mask
a[:, 0]         # all rows, first column
\`\`\`

## Broadcasting
\`\`\`python
a = np.array([[1,2,3],[4,5,6]])  # (2,3)
b = np.array([10, 20, 30])       # (3,)
a + b  # broadcasts b to (2,3)
\`\`\``,
    practiceExercises: [
      { title: "Matrix Multiplication", description: "Implement matrix multiplication without using np.dot — then compare speed with vectorized version." },
      { title: "Image as Array", description: "Load an image with matplotlib, treat it as a NumPy array, and apply transformations." }
    ],
    quiz: [
      { id: "np-q1", question: "What is the shape of np.zeros((3, 4))?", options: ["(4, 3)", "(3,)", "(3, 4)", "12"], correctIndex: 2, explanation: "np.zeros((3, 4)) creates a 3x4 array filled with zeros." },
      { id: "np-q2", question: "What does vectorization mean in NumPy?", options: ["Saving arrays to files", "Applying operations element-wise without explicit loops", "Converting lists to arrays", "Creating multidimensional arrays"], correctIndex: 1, explanation: "Vectorization applies operations on entire arrays using optimized C code, avoiding slow Python loops." },
      { id: "np-q3", question: "What is broadcasting?", options: ["Sending data over a network", "Applying operations between arrays of different shapes", "Flattening a multidimensional array", "Casting dtypes"], correctIndex: 1, explanation: "Broadcasting allows NumPy to perform operations on arrays with different but compatible shapes." },
      { id: "np-q4", question: "What does np.reshape(-1) do?", options: ["Reverses the array", "Flattens the array to 1D", "Creates a square matrix", "Removes None values"], correctIndex: 1, explanation: "-1 in reshape means 'infer this dimension' — reshape(-1) flattens to 1D." },
      { id: "np-q5", question: "Which function computes dot product of two vectors?", options: ["np.cross", "np.sum", "np.dot", "np.multiply"], correctIndex: 2, explanation: "np.dot computes the dot product (scalar result for 1D vectors)." }
    ],
    resources: [
      { title: "NumPy Official Docs", url: "https://numpy.org/doc/", type: "Documentation" },
      { title: "NumPy Cheat Sheet", url: "https://numpy.org/doc/stable/user/quickstart.html", type: "Cheat Sheet" }
    ]
  },
  {
    id: "pandas",
    title: "Pandas",
    description: "Data manipulation and analysis with DataFrames, groupby, merge, and time series.",
    level: "Intermediate",
    duration: "5 hours",
    lessons: 12,
    order: 8,
    topics: ["DataFrames & Series", "Data Cleaning", "GroupBy & Aggregation", "Merging & Joining", "Time Series", "IO: CSV/Excel/SQL"],
    overview: "Pandas is the go-to library for data manipulation in Python. Every data scientist spends hours in Pandas daily.",
    objectives: [
      "Create and manipulate DataFrames",
      "Clean messy real-world data",
      "Aggregate data with groupby",
      "Merge and join datasets",
      "Handle time series data"
    ],
    theoryNotes: `# Pandas

## DataFrames
\`\`\`python
import pandas as pd

df = pd.read_csv("data.csv")
df.head()
df.info()
df.describe()
\`\`\`

## Data Cleaning
\`\`\`python
df.dropna()
df.fillna(0)
df['age'] = pd.to_numeric(df['age'], errors='coerce')
df.drop_duplicates()
\`\`\`

## GroupBy
\`\`\`python
df.groupby('city')['sales'].agg(['sum', 'mean', 'count'])
\`\`\``,
    practiceExercises: [
      { title: "Titanic Analysis", description: "Load the Titanic dataset. Find survival rate by gender, class, and age group." },
      { title: "Sales Dashboard Data", description: "Process a sales CSV: clean nulls, aggregate by month/region, compute growth rate." }
    ],
    quiz: [
      { id: "pd-q1", question: "What does df.dropna() do?", options: ["Fills missing values with 0", "Removes rows with any NaN values", "Removes columns with NaN", "Converts NaN to None"], correctIndex: 1, explanation: "dropna() removes rows (by default) that contain any NaN values." },
      { id: "pd-q2", question: "How do you select rows where 'age' > 30?", options: ["df.filter(age > 30)", "df[df['age'] > 30]", "df.where('age' > 30)", "df.select(age='>30')"], correctIndex: 1, explanation: "Boolean indexing: df[df['age'] > 30] creates a boolean mask and filters rows." },
      { id: "pd-q3", question: "What is the difference between loc and iloc?", options: ["No difference", "loc uses labels; iloc uses integer positions", "loc is faster", "iloc is for column selection only"], correctIndex: 1, explanation: "loc uses label-based indexing; iloc uses integer position-based indexing." },
      { id: "pd-q4", question: "What does pd.merge(df1, df2, on='id') do?", options: ["Concatenates vertically", "Joins on matching 'id' values (inner join by default)", "Appends df2 to df1", "Merges column names"], correctIndex: 1, explanation: "pd.merge performs a SQL-like join on the specified key column." },
      { id: "pd-q5", question: "What does df.groupby('col').mean() return?", options: ["A single value", "The mean of each column per group", "The most frequent value", "A sorted DataFrame"], correctIndex: 1, explanation: "groupby + mean returns the mean of each numeric column for each group." }
    ],
    resources: [
      { title: "Pandas Docs", url: "https://pandas.pydata.org/docs/", type: "Documentation" },
      { title: "Pandas Cheat Sheet", url: "https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf", type: "Cheat Sheet" }
    ]
  },
  {
    id: "matplotlib",
    title: "Matplotlib",
    description: "Create publication-quality visualizations with plots, charts, and custom styling.",
    level: "Intermediate",
    duration: "3 hours",
    lessons: 8,
    order: 9,
    topics: ["Line & Scatter Plots", "Bar & Pie Charts", "Histograms", "Subplots", "Customization", "Saving Figures"],
    overview: "Matplotlib is the foundational plotting library in Python. Master it to create any visualization you can imagine.",
    objectives: [
      "Create line, scatter, bar, and pie charts",
      "Customize colors, labels, and styles",
      "Build complex multi-panel figures",
      "Save publication-quality figures"
    ],
    theoryNotes: `# Matplotlib

\`\`\`python
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 100)
y = np.sin(x)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))

ax1.plot(x, y, 'b-', linewidth=2, label='sin(x)')
ax1.set_title('Sine Wave')
ax1.legend()
ax1.grid(True, alpha=0.3)

ax2.scatter(np.random.randn(100), np.random.randn(100),
            c='red', alpha=0.5)
ax2.set_title('Scatter Plot')

plt.tight_layout()
plt.savefig('figure.png', dpi=300, bbox_inches='tight')
\`\`\``,
    practiceExercises: [
      { title: "Multi-chart Dashboard", description: "Create a 2x2 grid of plots: line chart, bar chart, pie chart, and scatter plot for sample sales data." }
    ],
    quiz: [
      { id: "mpl-q1", question: "What does plt.tight_layout() do?", options: ["Increases figure size", "Adjusts subplot spacing to prevent overlap", "Saves the figure", "Changes the font size"], correctIndex: 1, explanation: "tight_layout automatically adjusts subplot params to give specified padding." },
      { id: "mpl-q2", question: "How do you set the title of the entire figure (not a subplot)?", options: ["plt.title()", "fig.suptitle()", "ax.set_title()", "plt.heading()"], correctIndex: 1, explanation: "fig.suptitle() sets a centered title for the entire figure." },
      { id: "mpl-q3", question: "What is figsize=(8, 6)?", options: ["Pixels", "Centimeters", "Inches at 72 DPI", "Relative units"], correctIndex: 2, explanation: "figsize specifies the figure size in inches at 72 DPI by default." },
      { id: "mpl-q4", question: "Which method creates a histogram?", options: ["plt.hist()", "plt.bar()", "plt.histogram()", "plt.bins()"], correctIndex: 0, explanation: "plt.hist() or ax.hist() creates a histogram." },
      { id: "mpl-q5", question: "How do you display the plot in a Jupyter notebook?", options: ["plt.show()", "plt.render()", "plt.display()", "plt.draw()"], correctIndex: 0, explanation: "plt.show() renders and displays the figure." }
    ],
    resources: [
      { title: "Matplotlib Docs", url: "https://matplotlib.org/stable/", type: "Documentation" }
    ]
  },
  {
    id: "ml-fundamentals",
    title: "Machine Learning Fundamentals",
    description: "Core ML concepts: supervised learning, unsupervised learning, bias-variance tradeoff, and model evaluation.",
    level: "Intermediate",
    duration: "8 hours",
    lessons: 18,
    order: 12,
    topics: ["Types of ML", "Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Cross-Validation", "Bias-Variance Tradeoff"],
    overview: "Machine Learning is about teaching computers to learn from data. This course gives you the conceptual foundation before diving into algorithms.",
    objectives: [
      "Distinguish supervised, unsupervised, and reinforcement learning",
      "Understand the machine learning pipeline end-to-end",
      "Evaluate models with appropriate metrics",
      "Apply cross-validation correctly",
      "Diagnose and fix underfitting and overfitting"
    ],
    theoryNotes: `# Machine Learning Fundamentals

## Types of ML
- **Supervised**: labeled data (regression, classification)
- **Unsupervised**: unlabeled data (clustering, dimensionality reduction)
- **Reinforcement**: agent learning via rewards

## The ML Pipeline
1. Define the problem
2. Collect & clean data
3. Feature engineering
4. Choose algorithm
5. Train model
6. Evaluate
7. Deploy

## Bias-Variance Tradeoff
- **High bias** = underfitting (too simple)
- **High variance** = overfitting (too complex)
- Goal: find the sweet spot

## Key Metrics
\`\`\`python
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from sklearn.model_selection import cross_val_score
\`\`\``,
    practiceExercises: [
      { title: "Manual Linear Regression", description: "Implement gradient descent for linear regression from scratch using NumPy." },
      { title: "Bias-Variance Diagnosis", description: "Given learning curves, identify whether a model is underfitting or overfitting and propose fixes." }
    ],
    quiz: [
      { id: "mlf-q1", question: "What is overfitting?", options: ["Model performs poorly on both train and test", "Model performs well on train but poorly on test", "Model performs well on test only", "Model is too simple"], correctIndex: 1, explanation: "Overfitting means the model memorized the training data but fails to generalize to new data." },
      { id: "mlf-q2", question: "What does cross-validation do?", options: ["Validates input data format", "Evaluates model on multiple train/test splits to reduce variance", "Prevents data leakage", "Automatically selects the best model"], correctIndex: 1, explanation: "Cross-validation (e.g. k-fold) evaluates model performance across k different splits." },
      { id: "mlf-q3", question: "Which metric is best for imbalanced classification?", options: ["Accuracy", "F1-Score", "R²", "MAE"], correctIndex: 1, explanation: "F1-Score (harmonic mean of precision and recall) handles class imbalance better than accuracy." },
      { id: "mlf-q4", question: "What is feature engineering?", options: ["Choosing the ML algorithm", "Creating or transforming features to improve model performance", "Splitting data into train/test", "Tuning hyperparameters"], correctIndex: 1, explanation: "Feature engineering creates, transforms, or selects features to give the model better signal." },
      { id: "mlf-q5", question: "What is the purpose of a validation set?", options: ["Final model evaluation", "Hyperparameter tuning during training", "Data augmentation", "Feature scaling"], correctIndex: 1, explanation: "The validation set is used to tune hyperparameters without touching the held-out test set." }
    ],
    resources: [
      { title: "Hands-On ML with Scikit-Learn (Book)", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/", type: "Book" },
      { title: "StatQuest ML Playlist", url: "https://www.youtube.com/@statquest", type: "YouTube" }
    ]
  },
  {
    id: "scikit-learn",
    title: "Scikit-Learn",
    description: "Apply ML algorithms with Scikit-Learn: regression, classification, clustering, and pipelines.",
    level: "Intermediate",
    duration: "7 hours",
    lessons: 16,
    order: 13,
    topics: ["Linear Models", "Decision Trees", "Random Forests", "SVM", "Clustering", "Pipelines & Grid Search"],
    overview: "Scikit-Learn is the most-used ML library for classical algorithms. Learn to use it like a professional with pipelines and proper evaluation.",
    objectives: [
      "Train and evaluate supervised learning models",
      "Implement clustering algorithms",
      "Build end-to-end ML pipelines",
      "Tune hyperparameters with GridSearchCV"
    ],
    theoryNotes: `# Scikit-Learn

## Basic Usage Pattern
\`\`\`python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

pipe = Pipeline([
    ('scaler', StandardScaler()),
    ('clf', RandomForestClassifier(n_estimators=100))
])

pipe.fit(X_train, y_train)
print(pipe.score(X_test, y_test))
\`\`\`

## GridSearchCV
\`\`\`python
from sklearn.model_selection import GridSearchCV

params = {'clf__n_estimators': [50, 100, 200]}
gs = GridSearchCV(pipe, params, cv=5)
gs.fit(X_train, y_train)
print(gs.best_params_)
\`\`\``,
    practiceExercises: [
      { title: "House Price Prediction", description: "Train a regression model on the California Housing dataset. Compare Linear Regression vs Ridge vs Random Forest." },
      { title: "Customer Segmentation", description: "Apply KMeans clustering to an e-commerce dataset to identify customer groups." }
    ],
    quiz: [
      { id: "sk-q1", question: "What does fit_transform() do that fit() + transform() doesn't?", options: ["It's more accurate", "It does both in one step, more efficient for training data", "It prevents overfitting", "It's used only for supervised learning"], correctIndex: 1, explanation: "fit_transform() fits and transforms in one call, slightly more efficient for training data." },
      { id: "sk-q2", question: "What is data leakage in an ML pipeline?", options: ["Missing values in the dataset", "Test set information leaking into training", "Memory leaks during training", "Overlapping feature names"], correctIndex: 1, explanation: "Data leakage occurs when test set information influences training, giving inflated evaluation scores." },
      { id: "sk-q3", question: "What does n_estimators control in RandomForest?", options: ["Depth of each tree", "Number of trees in the forest", "Minimum samples per leaf", "Feature selection method"], correctIndex: 1, explanation: "n_estimators controls how many decision trees are built and averaged." },
      { id: "sk-q4", question: "What is regularization?", options: ["Data normalization", "Penalty on model complexity to reduce overfitting", "A type of cross-validation", "Rounding weights"], correctIndex: 1, explanation: "Regularization adds a penalty term to the loss function to discourage overly complex models." },
      { id: "sk-q5", question: "What does GridSearchCV do?", options: ["Visualizes the model", "Exhaustively searches hyperparameter combinations with cross-validation", "Downloads datasets", "Scales features automatically"], correctIndex: 1, explanation: "GridSearchCV tries all combinations of specified hyperparameters using cross-validation." }
    ],
    resources: [
      { title: "Scikit-Learn Docs", url: "https://scikit-learn.org/stable/", type: "Documentation" },
      { title: "Scikit-Learn Cheat Sheet", url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/", type: "Cheat Sheet" }
    ]
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    description: "Neural networks, backpropagation, activation functions, and training strategies.",
    level: "Advanced",
    duration: "10 hours",
    lessons: 20,
    order: 15,
    topics: ["Perceptrons & MLPs", "Backpropagation", "Activation Functions", "Optimizers", "Regularization", "Batch Normalization"],
    overview: "Deep Learning is the engine behind modern AI — from ChatGPT to image recognition. Master the theory before building complex networks.",
    objectives: [
      "Understand the mathematics of neural networks",
      "Implement backpropagation from scratch",
      "Choose appropriate activation functions",
      "Apply modern optimization strategies",
      "Regularize networks to prevent overfitting"
    ],
    theoryNotes: `# Deep Learning

## Neural Network Forward Pass
\`\`\`python
import numpy as np

def sigmoid(z): return 1 / (1 + np.exp(-z))
def relu(z): return np.maximum(0, z)

# Layer: Z = W·X + b, A = activation(Z)
def forward(X, W, b, activation='relu'):
    Z = np.dot(W, X) + b
    return relu(Z) if activation == 'relu' else sigmoid(Z)
\`\`\`

## Key Optimizers
- **SGD**: noisy but escapes local minima
- **Adam**: adaptive learning rates, most popular
- **RMSprop**: good for RNNs

## Regularization
- Dropout: randomly zero activations
- L1/L2: weight penalties
- Batch Normalization: normalize layer inputs`,
    practiceExercises: [
      { title: "Neural Net from Scratch", description: "Implement a 2-layer neural network with backpropagation using only NumPy. Train on XOR problem." },
      { title: "MNIST Classifier", description: "Build an MLP with PyTorch or TensorFlow to achieve >98% accuracy on MNIST." }
    ],
    quiz: [
      { id: "dl-q1", question: "What is the vanishing gradient problem?", options: ["Gradients become too large", "Gradients become very small in deep networks, preventing learning", "The model forgets training data", "Memory overflow during backprop"], correctIndex: 1, explanation: "In deep networks, gradients shrink exponentially during backprop, causing early layers to barely update." },
      { id: "dl-q2", question: "What does Dropout do during training?", options: ["Removes entire layers", "Randomly deactivates neurons to reduce overfitting", "Speeds up inference", "Normalizes activations"], correctIndex: 1, explanation: "Dropout randomly sets neuron activations to 0 during training, forcing the network to learn redundant representations." },
      { id: "dl-q3", question: "What is the purpose of Batch Normalization?", options: ["Shuffle training data", "Normalize inputs to each layer for stable training", "Prevent gradient clipping", "Reduce model size"], correctIndex: 1, explanation: "Batch Normalization normalizes layer inputs to have zero mean and unit variance, stabilizing and speeding up training." },
      { id: "dl-q4", question: "What is the ReLU activation function?", options: ["sigmoid(x)", "tanh(x)", "max(0, x)", "x / (1 + |x|)"], correctIndex: 2, explanation: "ReLU (Rectified Linear Unit) = max(0, x), outputs 0 for negatives and x for positives." },
      { id: "dl-q5", question: "What is a learning rate?", options: ["Number of training epochs", "How much weights are updated per gradient step", "Size of the training batch", "Number of hidden layers"], correctIndex: 1, explanation: "Learning rate controls the step size when updating weights via gradient descent." }
    ],
    resources: [
      { title: "Deep Learning Book (Goodfellow)", url: "https://www.deeplearningbook.org/", type: "Book" },
      { title: "3Blue1Brown Neural Networks", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", type: "YouTube" }
    ]
  },
  {
    id: "pytorch",
    title: "PyTorch",
    description: "Build, train, and deploy neural networks with PyTorch's dynamic computation graphs.",
    level: "Advanced",
    duration: "10 hours",
    lessons: 20,
    order: 17,
    topics: ["Tensors", "Autograd", "nn.Module", "Training Loop", "CNNs & RNNs", "Model Saving"],
    overview: "PyTorch is the preferred deep learning framework for researchers and increasingly for production. Learn to build anything with it.",
    objectives: [
      "Manipulate tensors on CPU and GPU",
      "Use autograd for automatic differentiation",
      "Build custom models with nn.Module",
      "Implement complete training loops",
      "Build CNNs and RNNs"
    ],
    theoryNotes: `# PyTorch

## Tensors
\`\`\`python
import torch

x = torch.tensor([1., 2., 3.], requires_grad=True)
y = x ** 2 + 2 * x
loss = y.sum()
loss.backward()
print(x.grad)  # [4., 6., 8.]
\`\`\`

## Custom Model
\`\`\`python
import torch.nn as nn

class MLP(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(784, 256),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(256, 10)
        )
    
    def forward(self, x):
        return self.net(x)
\`\`\``,
    practiceExercises: [
      { title: "Image Classifier", description: "Train a CNN on CIFAR-10 with data augmentation. Aim for >85% accuracy." },
      { title: "Custom Dataset", description: "Implement a custom Dataset class and DataLoader for a folder of images." }
    ],
    quiz: [
      { id: "pt-q1", question: "What does requires_grad=True do in PyTorch?", options: ["Stores the tensor on GPU", "Enables gradient computation for that tensor", "Freezes the tensor", "Converts to float32"], correctIndex: 1, explanation: "requires_grad=True tells PyTorch to track operations on this tensor for autograd." },
      { id: "pt-q2", question: "What is .backward() used for?", options: ["Loading a model checkpoint", "Computing gradients via backpropagation", "Reversing a tensor", "Saving model weights"], correctIndex: 1, explanation: ".backward() computes gradients of the loss with respect to all tensors with requires_grad=True." },
      { id: "pt-q3", question: "What does optimizer.zero_grad() do?", options: ["Resets the model weights", "Clears gradients from the previous step", "Saves the optimizer state", "Scales the learning rate"], correctIndex: 1, explanation: "zero_grad() clears accumulated gradients — must be called before each backward pass." },
      { id: "pt-q4", question: "What is the DataLoader used for?", options: ["Downloading datasets", "Batching, shuffling, and loading data in parallel", "Saving model predictions", "Preprocessing images"], correctIndex: 1, explanation: "DataLoader wraps a Dataset and provides batching, shuffling, and multi-worker data loading." },
      { id: "pt-q5", question: "What does model.eval() do?", options: ["Evaluates accuracy", "Switches model to inference mode (disables dropout/batchnorm training behavior)", "Saves the model", "Runs the test loop"], correctIndex: 1, explanation: "model.eval() disables dropout and sets BatchNorm to use running statistics for inference." }
    ],
    resources: [
      { title: "PyTorch Docs", url: "https://pytorch.org/docs/", type: "Documentation" },
      { title: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/", type: "Course" }
    ]
  },
  {
    id: "nlp",
    title: "Natural Language Processing",
    description: "Text preprocessing, embeddings, transformers, sentiment analysis, and named entity recognition.",
    level: "Advanced",
    duration: "10 hours",
    lessons: 20,
    order: 21,
    topics: ["Text Preprocessing", "TF-IDF & Embeddings", "Word2Vec", "Transformers", "BERT", "Sentiment Analysis"],
    overview: "NLP powers search engines, chatbots, translation, and summarization. Learn the full pipeline from raw text to transformer models.",
    objectives: [
      "Preprocess text: tokenize, stem, lemmatize",
      "Build TF-IDF and word embedding representations",
      "Fine-tune transformer models with HuggingFace",
      "Build sentiment analysis and text classification pipelines"
    ],
    theoryNotes: `# Natural Language Processing

## Text Preprocessing
\`\`\`python
import re
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

def preprocess(text):
    text = text.lower()
    text = re.sub(r'[^a-z\s]', '', text)
    tokens = word_tokenize(text)
    stop_words = set(stopwords.words('english'))
    lemmatizer = WordNetLemmatizer()
    return [lemmatizer.lemmatize(t) for t in tokens 
            if t not in stop_words]
\`\`\`

## HuggingFace Transformers
\`\`\`python
from transformers import pipeline

sentiment = pipeline("sentiment-analysis")
result = sentiment("I love this product!")
# [{'label': 'POSITIVE', 'score': 0.9998}]
\`\`\``,
    practiceExercises: [
      { title: "Spam Classifier", description: "Build a text classification model to detect spam emails using TF-IDF + Naive Bayes." },
      { title: "Sentiment Analysis", description: "Fine-tune a BERT model on movie reviews for sentiment classification." }
    ],
    quiz: [
      { id: "nlp-q1", question: "What is tokenization?", options: ["Encrypting text", "Splitting text into individual words or subwords", "Removing stop words", "Converting text to numbers"], correctIndex: 1, explanation: "Tokenization splits raw text into tokens (words, subwords, or characters) for processing." },
      { id: "nlp-q2", question: "What is TF-IDF?", options: ["A type of neural network", "Term Frequency-Inverse Document Frequency: measures word importance", "A tokenization method", "A type of word embedding"], correctIndex: 1, explanation: "TF-IDF scores how important a word is in a document relative to a corpus." },
      { id: "nlp-q3", question: "What is the 'attention' mechanism in Transformers?", options: ["Memory management", "Weighting the importance of each word relative to all others", "A type of regularization", "The positional encoding scheme"], correctIndex: 1, explanation: "Attention computes a weighted sum of all token representations, allowing the model to focus on relevant context." },
      { id: "nlp-q4", question: "What does BERT stand for?", options: ["Binary Encoding for Recurrent Transformers", "Bidirectional Encoder Representations from Transformers", "Batch-Embedded Regression Trees", "Byte-Efficient Representation Technique"], correctIndex: 1, explanation: "BERT is Bidirectional Encoder Representations from Transformers — it reads text in both directions." },
      { id: "nlp-q5", question: "What is a stop word?", options: ["A word that causes model errors", "A common word with little semantic meaning (e.g. 'the', 'is')", "A word at the end of a sentence", "A masked word in BERT"], correctIndex: 1, explanation: "Stop words are common words (the, is, at) often filtered out in preprocessing as they carry little meaning." }
    ],
    resources: [
      { title: "HuggingFace Docs", url: "https://huggingface.co/docs", type: "Documentation" },
      { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762", type: "Research Paper" }
    ]
  },
  {
    id: "llms",
    title: "LLMs & Generative AI",
    description: "Understanding large language models, prompt engineering, fine-tuning, and the GPT architecture.",
    level: "Expert",
    duration: "12 hours",
    lessons: 22,
    order: 22,
    topics: ["Transformer Architecture", "GPT & BERT Variants", "Prompt Engineering", "Few-Shot Learning", "Fine-tuning LLMs", "RLHF"],
    overview: "Large Language Models have transformed AI. Learn how they work, how to use them effectively, and how to adapt them for your applications.",
    objectives: [
      "Understand the GPT and transformer architecture deeply",
      "Master prompt engineering techniques",
      "Fine-tune open-source LLMs",
      "Apply RLHF and instruction tuning concepts"
    ],
    theoryNotes: `# LLMs & Generative AI

## GPT Architecture
- Autoregressive: predicts next token
- Decoder-only transformer
- Trained on massive text corpora
- RLHF for alignment

## Prompt Engineering
\`\`\`python
from openai import OpenAI
client = OpenAI()

# Zero-shot
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "Classify: positive/negative: 'Great product!'"}]
)

# Chain-of-thought
cot_prompt = "Let's think step by step..."
\`\`\`

## Fine-tuning
\`\`\`python
from transformers import AutoModelForCausalLM, Trainer
# LoRA for efficient fine-tuning
from peft import LoraConfig, get_peft_model
\`\`\``,
    practiceExercises: [
      { title: "Prompt Engineering Lab", description: "Compare zero-shot, few-shot, and chain-of-thought prompting on a reasoning task." },
      { title: "LoRA Fine-tuning", description: "Fine-tune a Llama model on a custom dataset using LoRA and evaluate on held-out examples." }
    ],
    quiz: [
      { id: "llm-q1", question: "What is 'temperature' in LLM generation?", options: ["Hardware temperature monitoring", "Controls randomness: higher = more creative, lower = more deterministic", "The learning rate", "Batch processing speed"], correctIndex: 1, explanation: "Temperature scales the logits before sampling — higher temperature produces more diverse/random outputs." },
      { id: "llm-q2", question: "What is RLHF?", options: ["Recurrent Learning from Human Feedback", "Reinforcement Learning from Human Feedback", "Regularization Loss for Hierarchical Features", "Random Layer Height Freezing"], correctIndex: 1, explanation: "RLHF trains a reward model on human preferences and uses RL to optimize the LLM to maximize that reward." },
      { id: "llm-q3", question: "What is few-shot prompting?", options: ["Training on small datasets", "Providing examples in the prompt to guide model behavior", "A parameter-efficient fine-tuning technique", "Reducing model size"], correctIndex: 1, explanation: "Few-shot prompting includes a few input-output examples in the prompt to demonstrate the desired behavior." },
      { id: "llm-q4", question: "What is LoRA?", options: ["A type of attention mechanism", "Low-Rank Adaptation: efficient fine-tuning by training small adapter matrices", "A dataset for language models", "A tokenization algorithm"], correctIndex: 1, explanation: "LoRA injects trainable low-rank matrices into frozen model weights, enabling fine-tuning with much fewer parameters." },
      { id: "llm-q5", question: "What is a 'hallucination' in LLMs?", options: ["A visualization bug", "When the model generates confident but factually incorrect information", "Slow inference speed", "Repeating the same text"], correctIndex: 1, explanation: "Hallucination occurs when an LLM generates plausible-sounding but fabricated facts." }
    ],
    resources: [
      { title: "GPT-3 Paper", url: "https://arxiv.org/abs/2005.14165", type: "Research Paper" },
      { title: "Andrej Karpathy - LLM Tutorial", url: "https://www.youtube.com/@karpathy", type: "YouTube" }
    ]
  },
  {
    id: "rag-systems",
    title: "RAG Systems",
    description: "Build Retrieval-Augmented Generation systems with vector databases and LLMs.",
    level: "Expert",
    duration: "8 hours",
    lessons: 14,
    order: 23,
    topics: ["Vector Embeddings", "Vector Databases", "Retrieval Strategies", "LangChain", "Re-ranking", "Evaluation"],
    overview: "RAG is the dominant architecture for giving LLMs access to your own data without fine-tuning. Build production-grade knowledge systems.",
    objectives: [
      "Generate and store vector embeddings",
      "Query vector databases with semantic search",
      "Build complete RAG pipelines with LangChain",
      "Evaluate RAG quality with RAGAS"
    ],
    theoryNotes: `# RAG Systems

## Architecture
1. **Indexing**: chunk documents → embed → store in vector DB
2. **Retrieval**: embed query → ANN search → top-k chunks
3. **Generation**: prompt LLM with context + question

## LangChain RAG
\`\`\`python
from langchain.vectorstores import Chroma
from langchain.embeddings import OpenAIEmbeddings
from langchain.chains import RetrievalQA
from langchain.llms import OpenAI

# Build index
vectorstore = Chroma.from_documents(docs, OpenAIEmbeddings())

# Query
qa = RetrievalQA.from_chain_type(
    llm=OpenAI(),
    retriever=vectorstore.as_retriever(search_kwargs={"k": 4})
)
result = qa.run("What is the refund policy?")
\`\`\``,
    practiceExercises: [
      { title: "PDF Q&A System", description: "Build a RAG system that ingests a PDF and answers questions about its contents." },
      { title: "Multi-document Search", description: "Index a collection of documents and implement hybrid search (semantic + keyword)." }
    ],
    quiz: [
      { id: "rag-q1", question: "What is a vector embedding?", options: ["A type of database index", "A dense numerical representation of text in high-dimensional space", "A compression algorithm", "A fine-tuning technique"], correctIndex: 1, explanation: "Embeddings map text (or any data) to dense vectors where semantic similarity = proximity in vector space." },
      { id: "rag-q2", question: "What does ANN stand for in vector search?", options: ["Artificial Neural Network", "Approximate Nearest Neighbor", "Automated Node Navigation", "Attention-based Node Network"], correctIndex: 1, explanation: "ANN search finds the approximate nearest neighbors in vector space — exact search is too slow at scale." },
      { id: "rag-q3", question: "Why is chunking important in RAG?", options: ["To reduce API costs", "LLMs have limited context windows — smaller chunks fit more relevant content", "To speed up embedding", "To remove duplicate documents"], correctIndex: 1, explanation: "Chunking splits documents into pieces that fit context windows and allows precise retrieval of relevant sections." },
      { id: "rag-q4", question: "What is a retriever's job?", options: ["Generating answers", "Finding relevant document chunks for a given query", "Training the LLM", "Storing embeddings"], correctIndex: 1, explanation: "The retriever finds the most relevant chunks from the vector store to pass as context to the LLM." },
      { id: "rag-q5", question: "What is re-ranking in RAG?", options: ["Sorting results alphabetically", "A second-pass model that reorders retrieved chunks by relevance quality", "Fine-tuning the retriever", "Generating multiple answers"], correctIndex: 1, explanation: "Re-ranking applies a cross-encoder model to re-score retrieved chunks, improving final answer quality." }
    ],
    resources: [
      { title: "LangChain Docs", url: "https://python.langchain.com/docs/", type: "Documentation" },
      { title: "RAGAS Evaluation", url: "https://docs.ragas.io/", type: "Documentation" }
    ]
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    description: "Build autonomous AI agents with tool use, memory, planning, and multi-agent systems.",
    level: "Expert",
    duration: "10 hours",
    lessons: 18,
    order: 24,
    topics: ["Agent Architectures", "Tool Use", "Memory Systems", "Planning (ReAct)", "LangGraph", "Multi-agent Systems"],
    overview: "AI Agents can browse the web, write code, call APIs, and execute multi-step plans. This is the cutting edge of applied AI.",
    objectives: [
      "Understand ReAct and Plan-and-Execute agent patterns",
      "Build agents with tool use and memory",
      "Use LangGraph for stateful agent workflows",
      "Implement multi-agent collaboration"
    ],
    theoryNotes: `# AI Agents

## ReAct Pattern
Thought → Action → Observation → Thought → ...

\`\`\`python
from langchain.agents import create_react_agent
from langchain.tools import tool

@tool
def search_web(query: str) -> str:
    """Search the web for current information."""
    # implementation

@tool  
def run_python(code: str) -> str:
    """Execute Python code and return output."""
    # implementation

agent = create_react_agent(llm=gpt4, tools=[search_web, run_python])
result = agent.invoke({"input": "What's the latest AI news?"})
\`\`\`

## Memory
- Short-term: conversation buffer
- Long-term: vector store
- Entity: structured knowledge`,
    practiceExercises: [
      { title: "Research Agent", description: "Build an agent that can search the web, read articles, and write a structured research report." },
      { title: "Code Interpreter Agent", description: "Implement an agent that can write and execute Python code to solve data analysis tasks." }
    ],
    quiz: [
      { id: "agent-q1", question: "What is the ReAct pattern?", options: ["A React.js framework pattern", "Reasoning + Acting: LLM alternates between reasoning and tool use", "A reinforcement learning algorithm", "A memory architecture"], correctIndex: 1, explanation: "ReAct interleaves reasoning (Thought) and actions (Action) with observations, creating a loop until the task is done." },
      { id: "agent-q2", question: "What is a tool in the context of AI agents?", options: ["A training framework", "A function the agent can call to interact with the world", "A type of memory", "A fine-tuning method"], correctIndex: 1, explanation: "Tools are functions (web search, code execution, APIs) that an agent can invoke to gather information or take actions." },
      { id: "agent-q3", question: "What is the purpose of agent memory?", options: ["Speed up inference", "Persist information across steps and conversations", "Reduce hallucination", "Enable multi-modal inputs"], correctIndex: 1, explanation: "Memory allows agents to remember context, previous interactions, and accumulated knowledge across steps." },
      { id: "agent-q4", question: "What is LangGraph?", options: ["A visualization library", "A framework for building stateful, multi-actor agent workflows as graphs", "A vector database", "A fine-tuning tool"], correctIndex: 1, explanation: "LangGraph models agent workflows as directed graphs, enabling complex stateful multi-step and multi-agent applications." },
      { id: "agent-q5", question: "What is a multi-agent system?", options: ["Running one agent multiple times", "Multiple specialized agents collaborating to solve complex tasks", "An agent with multiple tools", "A distributed training setup"], correctIndex: 1, explanation: "Multi-agent systems use specialized sub-agents (researcher, coder, critic) that collaborate and pass results to each other." }
    ],
    resources: [
      { title: "LangGraph Docs", url: "https://langchain-ai.github.io/langgraph/", type: "Documentation" },
      { title: "AutoGPT GitHub", url: "https://github.com/Significant-Gravitas/AutoGPT", type: "Documentation" }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "calculator",
    title: "Calculator",
    description: "A functional calculator with basic and scientific operations.",
    level: "Beginner",
    techStack: ["Python", "Tkinter or CLI"],
    features: ["Basic arithmetic", "History log", "Error handling for division by zero", "Clear and backspace"],
    tips: "Start with a simple class-based design. Handle edge cases like division by zero and chained operations carefully."
  },
  {
    id: "todo-app",
    title: "To-Do App",
    description: "Task management app with add, complete, delete, and filter features.",
    level: "Beginner",
    techStack: ["Python", "SQLite or JSON storage"],
    features: ["Add/edit/delete tasks", "Mark complete", "Filter by status", "Persist to file or DB"],
    tips: "Use a simple data model: {id, title, completed, created_at}. JSON works great for a beginner project."
  },
  {
    id: "password-generator",
    title: "Password Generator",
    description: "Generate secure passwords with custom rules and strength checking.",
    level: "Beginner",
    techStack: ["Python", "secrets module"],
    features: ["Custom length", "Include/exclude symbols/numbers", "Strength meter", "Copy to clipboard"],
    tips: "Use Python's secrets module (not random!) for cryptographically secure passwords."
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    description: "Track income and expenses with categories, budgets, and monthly reports.",
    level: "Intermediate",
    techStack: ["Python", "SQLite", "Matplotlib"],
    features: ["Add/edit/delete transactions", "Category budgets", "Monthly chart", "Export to CSV"],
    tips: "Design your DB schema first: transactions(id, amount, category, date, note). SQLite is perfect here."
  },
  {
    id: "weather-app",
    title: "Weather App",
    description: "Real-time weather with 5-day forecast using a public weather API.",
    level: "Intermediate",
    techStack: ["Python", "requests", "OpenWeatherMap API"],
    features: ["Current weather", "5-day forecast", "Search by city", "Weather icons"],
    tips: "Get a free OpenWeatherMap API key. Handle API rate limits and network errors gracefully."
  },
  {
    id: "recommendation-system",
    title: "Recommendation System",
    description: "Collaborative filtering and content-based movie recommendations.",
    level: "Advanced",
    techStack: ["Python", "Scikit-Learn", "Pandas", "Surprise library"],
    features: ["User-based collaborative filtering", "Item similarity", "Cold start handling", "Evaluation with RMSE"],
    tips: "Start with the MovieLens dataset. Implement user-based CF first, then compare with matrix factorization."
  },
  {
    id: "image-classifier",
    title: "Image Classifier",
    description: "CNN-based image classifier trained on CIFAR-10 with a web demo.",
    level: "Advanced",
    techStack: ["Python", "PyTorch", "FastAPI"],
    features: ["CNN architecture", "Data augmentation", "Training visualization", "REST API endpoint"],
    tips: "Use transfer learning with a pretrained ResNet for much better accuracy with less training time."
  },
  {
    id: "ai-chatbot",
    title: "AI Chatbot",
    description: "Context-aware chatbot with memory, personality, and RAG capabilities.",
    level: "Advanced",
    techStack: ["Python", "LangChain", "OpenAI API", "Streamlit"],
    features: ["Multi-turn conversation", "Custom persona", "Long-term memory", "Document Q&A"],
    tips: "Define the chatbot's system prompt carefully. Add memory with LangChain ConversationBufferMemory."
  },
  {
    id: "rag-chatbot",
    title: "RAG Chatbot",
    description: "A production-grade chatbot that answers questions from your own documents.",
    level: "Expert",
    techStack: ["Python", "LangChain", "ChromaDB", "OpenAI", "Streamlit"],
    features: ["PDF ingestion", "Semantic search", "Source citations", "Streaming responses"],
    tips: "Focus on chunking strategy and chunk size — it dramatically affects answer quality. Try chunk sizes 256, 512, 1024."
  },
  {
    id: "ai-agent",
    title: "AI Agent",
    description: "An autonomous agent that can search the web, run code, and complete multi-step tasks.",
    level: "Expert",
    techStack: ["Python", "LangGraph", "OpenAI", "DuckDuckGo API"],
    features: ["Web search tool", "Code execution", "Task planning", "Output report generation"],
    tips: "Implement error recovery in your agent loop — tools fail, and the agent needs to retry with different approaches."
  },
  {
    id: "resume-analyzer",
    title: "Resume Analyzer",
    description: "AI-powered resume analyzer that extracts skills, scores fit for job descriptions, and suggests improvements.",
    level: "Expert",
    techStack: ["Python", "LangChain", "PyPDF2", "FastAPI"],
    features: ["PDF parsing", "Skill extraction", "Job match scoring", "Improvement suggestions"],
    tips: "Use structured output with Pydantic models when extracting from LLMs for consistent parsing."
  }
];

export const RESOURCES: Resource[] = [
  {
    id: "py-crash-course",
    title: "Python Crash Course",
    description: "The most popular Python book for beginners. Hands-on projects from the start.",
    category: "Book",
    url: "https://nostarch.com/pythoncrashcourse2e",
    tags: ["Python", "Beginner"]
  },
  {
    id: "hands-on-ml",
    title: "Hands-On Machine Learning (Géron)",
    description: "The definitive guide to ML with Scikit-Learn, Keras, and TensorFlow. Practical and comprehensive.",
    category: "Book",
    url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/",
    tags: ["ML", "Deep Learning", "Scikit-Learn", "TensorFlow"]
  },
  {
    id: "dl-goodfellow",
    title: "Deep Learning (Goodfellow, Bengio, Courville)",
    description: "The canonical academic reference for deep learning theory. Free to read online.",
    category: "Book",
    url: "https://www.deeplearningbook.org/",
    tags: ["Deep Learning", "Advanced", "Theory"]
  },
  {
    id: "pytorch-docs",
    title: "PyTorch Documentation",
    description: "Official PyTorch docs with tutorials, API reference, and examples.",
    category: "Documentation",
    url: "https://pytorch.org/docs/",
    tags: ["PyTorch", "Deep Learning"]
  },
  {
    id: "hf-docs",
    title: "HuggingFace Documentation",
    description: "Everything you need for Transformers, Diffusers, Datasets, and the Hub.",
    category: "Documentation",
    url: "https://huggingface.co/docs",
    tags: ["NLP", "LLMs", "Transformers"]
  },
  {
    id: "sklearn-docs",
    title: "Scikit-Learn Documentation",
    description: "Complete reference for all Scikit-Learn estimators, preprocessing, and pipelines.",
    category: "Documentation",
    url: "https://scikit-learn.org/stable/",
    tags: ["ML", "Scikit-Learn"]
  },
  {
    id: "pandas-docs",
    title: "Pandas Documentation",
    description: "Official Pandas docs with comprehensive user guide and API reference.",
    category: "Documentation",
    url: "https://pandas.pydata.org/docs/",
    tags: ["Pandas", "Data Analysis"]
  },
  {
    id: "3b1b-nn",
    title: "3Blue1Brown — Neural Networks",
    description: "The most beautiful visual explanation of neural networks and backpropagation. Essential watching.",
    category: "YouTube",
    url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
    tags: ["Deep Learning", "Visual", "Beginner-Friendly"]
  },
  {
    id: "karpathy-yt",
    title: "Andrej Karpathy — LLM Tutorials",
    description: "Ex-OpenAI researcher builds GPT from scratch. Unmissable for anyone serious about LLMs.",
    category: "YouTube",
    url: "https://www.youtube.com/@karpathy",
    tags: ["LLMs", "Deep Learning", "PyTorch"]
  },
  {
    id: "statquest",
    title: "StatQuest with Josh Starmer",
    description: "Complex ML and stats concepts explained clearly with minimal assumed knowledge.",
    category: "YouTube",
    url: "https://www.youtube.com/@statquest",
    tags: ["ML", "Statistics", "Beginner-Friendly"]
  },
  {
    id: "sentdex",
    title: "Sentdex",
    description: "Practical Python, ML, and finance projects. Great for learning by doing.",
    category: "YouTube",
    url: "https://www.youtube.com/@sentdex",
    tags: ["Python", "ML", "Practical"]
  },
  {
    id: "attention-paper",
    title: "Attention Is All You Need",
    description: "The landmark 2017 paper that introduced the Transformer architecture powering all modern LLMs.",
    category: "Research Paper",
    url: "https://arxiv.org/abs/1706.03762",
    tags: ["Transformers", "NLP", "Landmark"]
  },
  {
    id: "gpt3-paper",
    title: "GPT-3: Language Models are Few-Shot Learners",
    description: "OpenAI's seminal paper on GPT-3 and in-context learning. 175B parameters changed everything.",
    category: "Research Paper",
    url: "https://arxiv.org/abs/2005.14165",
    tags: ["LLMs", "GPT", "Landmark"]
  },
  {
    id: "bert-paper",
    title: "BERT: Pre-training of Deep Bidirectional Transformers",
    description: "Google's BERT paper. The foundation of modern NLP fine-tuning approaches.",
    category: "Research Paper",
    url: "https://arxiv.org/abs/1810.04805",
    tags: ["NLP", "Transformers", "Landmark"]
  },
  {
    id: "numpy-cheat",
    title: "NumPy Cheat Sheet",
    description: "Quick reference for the most-used NumPy functions and operations.",
    category: "Cheat Sheet",
    url: "https://numpy.org/doc/stable/user/quickstart.html",
    tags: ["NumPy", "Quick Reference"]
  },
  {
    id: "pandas-cheat",
    title: "Pandas Cheat Sheet",
    description: "Official Pandas cheat sheet covering DataFrames, indexing, and common operations.",
    category: "Cheat Sheet",
    url: "https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf",
    tags: ["Pandas", "Quick Reference"]
  },
  {
    id: "sklearn-cheat",
    title: "Scikit-Learn Algorithm Cheat Sheet",
    description: "Flowchart for choosing the right algorithm based on your problem type and data.",
    category: "Cheat Sheet",
    url: "https://scikit-learn.org/stable/tutorial/machine_learning_map/",
    tags: ["Scikit-Learn", "ML", "Quick Reference"]
  }
];

export const TESTIMONIALS = [
  { name: "Aryan Sharma", role: "ML Engineer @ Google", text: "AI Learning Hub took me from a Python beginner to landing my first ML job in 8 months. The structured roadmap removed all the guesswork." },
  { name: "Priya Chen", role: "Data Scientist @ Amazon", text: "The course quality is incredible — theory, practice, and projects all in one place. I went through the entire roadmap and it paid off immediately in interviews." },
  { name: "Marcus Williams", role: "AI Researcher @ DeepMind", text: "The LLMs and RAG sections are more current than most university courses. I was building AI Agents in weeks, not years." },
  { name: "Sofia Patel", role: "Senior Data Engineer @ Netflix", text: "Started with zero coding experience. Now I'm deploying ML models in production. The step-by-step roadmap made the impossible feel achievable." }
];

export const STATS = [
  { label: "Learners Enrolled", value: "47,000+", icon: "Users" },
  { label: "Courses Available", value: "27", icon: "BookOpen" },
  { label: "Projects to Build", value: "20+", icon: "Code2" },
  { label: "Avg. Completion Rate", value: "89%", icon: "TrendingUp" }
];
