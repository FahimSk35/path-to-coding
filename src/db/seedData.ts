// Reference data inserted into the database by `npm run db:seed`.
// Job-share numbers are approximate estimates (share of sampled software job
// postings that mention the skill) and are labelled as such in the UI.

type Diff = "Beginner" | "Intermediate" | "Advanced";

export const skillSeed: {
  id: string;
  name: string;
  short: string;
  description: string;
  difficulty: Diff;
  duration: string;
  topics: string[];
  requires: string[];
}[] = [
  { id: "fundamentals", name: "Programming Fundamentals", short: "Fundamentals", description: "Variables, conditions, loops and functions.", difficulty: "Beginner", duration: "3 weeks", topics: ["Variables", "Loops", "Functions"], requires: [] },
  { id: "git", name: "Git & Version Control", short: "Git", description: "Commits, branches and collaborating on GitHub.", difficulty: "Beginner", duration: "1 week", topics: ["Commits", "Branches", "Pull requests"], requires: [] },
  { id: "web", name: "HTML & CSS", short: "HTML/CSS", description: "Structure and style web pages.", difficulty: "Beginner", duration: "2 weeks", topics: ["HTML tags", "CSS layout", "Responsive design"], requires: [] },
  { id: "oop", name: "Object-Oriented Programming", short: "OOP", description: "Classes, objects, inheritance and encapsulation.", difficulty: "Intermediate", duration: "3 weeks", topics: ["Classes", "Inheritance", "Encapsulation", "Polymorphism"], requires: ["fundamentals"] },
  { id: "ds", name: "Data Structures", short: "Data Structures", description: "Arrays, lists, stacks, queues, trees and hash maps.", difficulty: "Intermediate", duration: "4 weeks", topics: ["Lists", "Stacks & Queues", "Hash Maps", "Trees"], requires: ["fundamentals"] },
  { id: "algorithms", name: "Algorithms & Problem Solving", short: "Algorithms", description: "Searching, sorting, recursion and complexity.", difficulty: "Advanced", duration: "4 weeks", topics: ["Big-O", "Sorting", "Recursion"], requires: ["ds"] },
  { id: "js", name: "JavaScript", short: "JavaScript", description: "The language of the web: DOM, async code and modern syntax.", difficulty: "Intermediate", duration: "4 weeks", topics: ["ES6 syntax", "DOM", "Async / Promises"], requires: ["fundamentals", "web"] },
  { id: "react", name: "React", short: "React", description: "Component-based user interfaces.", difficulty: "Intermediate", duration: "3 weeks", topics: ["Components", "State", "Hooks"], requires: ["js"] },
  { id: "sql", name: "Databases & SQL", short: "SQL", description: "Tables, queries, joins and database design.", difficulty: "Intermediate", duration: "3 weeks", topics: ["SELECT queries", "Joins", "Database design"], requires: ["fundamentals"] },
  { id: "api", name: "REST APIs", short: "REST APIs", description: "How applications talk using HTTP and JSON.", difficulty: "Intermediate", duration: "2 weeks", topics: ["HTTP methods", "JSON", "Status codes"], requires: ["fundamentals"] },
  { id: "backend", name: "Backend Development", short: "Backend", description: "Server-side apps with routing, validation and database access.", difficulty: "Advanced", duration: "5 weeks", topics: ["Node.js / Express", "Authentication basics", "Testing"], requires: ["api", "sql", "oop"] },
  { id: "python", name: "Python", short: "Python", description: "Python syntax and its data-analysis ecosystem.", difficulty: "Beginner", duration: "3 weeks", topics: ["Syntax", "Lists & dicts", "Libraries"], requires: ["fundamentals"] },
  { id: "ml", name: "Machine Learning Basics", short: "ML", description: "Training and evaluating simple models.", difficulty: "Advanced", duration: "5 weeks", topics: ["Regression", "Classification", "Evaluation"], requires: ["python", "algorithms"] },
  { id: "ai", name: "AI-Assisted Development", short: "AI Tools", description: "Using AI coding tools well: prompting, reviewing and verifying generated code.", difficulty: "Intermediate", duration: "1 week", topics: ["Prompting", "Code review of AI output", "Testing AI code"], requires: ["fundamentals"] },
];

export const careerSeed = [
  { id: "frontend", title: "Frontend Developer", description: "Build the visual, interactive parts of websites and apps that people use.", demand: "High demand" },
  { id: "backend", title: "Backend Developer", description: "Design servers, APIs and databases that power applications behind the scenes.", demand: "High demand" },
  { id: "fullstack", title: "Full-Stack Developer", description: "Work across both frontend and backend to deliver complete features.", demand: "Very high demand" },
  { id: "data", title: "Data Analyst", description: "Turn raw data into insights using queries, statistics and visualisation.", demand: "Growing demand" },
  { id: "ml", title: "Machine Learning Engineer", description: "Build and deploy models that learn from data to make predictions.", demand: "Growing demand" },
];

// [careerId, skillId, target depth %, approx % of job postings mentioning it]
export const careerSkillSeed: [string, string, number, number][] = [
  ["frontend", "web", 80, 95], ["frontend", "js", 80, 92], ["frontend", "react", 70, 70], ["frontend", "git", 50, 75], ["frontend", "api", 50, 55], ["frontend", "ai", 40, 40],
  ["backend", "fundamentals", 70, 90], ["backend", "oop", 70, 80], ["backend", "ds", 60, 60], ["backend", "sql", 75, 90], ["backend", "api", 70, 85], ["backend", "backend", 70, 88], ["backend", "git", 50, 80], ["backend", "ai", 40, 40],
  ["fullstack", "web", 70, 85], ["fullstack", "js", 75, 90], ["fullstack", "react", 65, 70], ["fullstack", "sql", 60, 75], ["fullstack", "api", 65, 80], ["fullstack", "backend", 60, 70], ["fullstack", "git", 50, 80], ["fullstack", "ai", 40, 40],
  ["data", "python", 70, 85], ["data", "sql", 80, 90], ["data", "ds", 50, 40], ["data", "fundamentals", 60, 60], ["data", "ml", 30, 35], ["data", "ai", 40, 40],
  ["ml", "python", 80, 95], ["ml", "ds", 60, 60], ["ml", "algorithms", 55, 55], ["ml", "ml", 70, 90], ["ml", "fundamentals", 70, 70], ["ml", "ai", 40, 50],
];

// [skillId, question, options, answerIndex, optional code]
export const questionSeed: [string, string, string[], number, string?][] = [
  ["fundamentals", "What is the main purpose of a function?", ["To store images", "To reuse a block of code", "To create a database", "To connect to the internet"], 1],
  ["fundamentals", "How many times will this loop print \"Hello\"?", ["2 times", "3 times", "4 times", "It never stops"], 1, 'for (let i = 0; i < 3; i++) {\n  console.log("Hello");\n}'],
  ["fundamentals", "Which data type is best for storing true or false?", ["String", "Integer", "Boolean", "Array"], 2],
  ["git", "Which command records your staged changes as a snapshot?", ["git push", "git commit", "git clone", "git branch"], 1],
  ["git", "What is a branch used for?", ["Deleting a repository", "Working on changes in isolation", "Compressing files", "Hiding commits forever"], 1],
  ["git", "What does a pull request do?", ["Downloads the whole internet", "Proposes merging your branch for review", "Deletes old commits", "Installs packages"], 1],
  ["web", "Which HTML tag creates a hyperlink?", ["<link>", "<a>", "<href>", "<url>"], 1],
  ["web", "Which CSS property changes text colour?", ["font-style", "text-color", "color", "background"], 2],
  ["web", "Which CSS feature lays items out in a flexible row or column?", ["display: flex", "float: none", "position: fixed", "overflow: hidden"], 0],
  ["oop", "In object-oriented programming, what is a class?", ["A blueprint for creating objects", "A type of loop", "A database table", "A web browser"], 0],
  ["oop", "What does inheritance allow?", ["A class to reuse another class's behaviour", "Faster internet", "Deleting objects", "Hiding the whole program"], 0],
  ["oop", "Encapsulation means...", ["Bundling data with the methods that use it and hiding internals", "Copying code many times", "Writing code without functions", "Using only global variables"], 0],
  ["ds", "Which structure works first-in, first-out?", ["Stack", "Queue", "Tree", "Set"], 1],
  ["ds", "Average-case lookup by key in a hash map is about...", ["O(1)", "O(n)", "O(n log n)", "O(n²)"], 0],
  ["ds", "Which structure is last-in, first-out?", ["Queue", "Stack", "Graph", "Array only"], 1],
  ["algorithms", "What is the time complexity of binary search on a sorted array?", ["O(n)", "O(log n)", "O(n²)", "O(1)"], 1],
  ["algorithms", "A recursive function must have...", ["A base case", "A loop", "A global variable", "A class"], 0],
  ["algorithms", "Which sort has O(n log n) average time?", ["Bubble sort", "Merge sort", "Insertion sort (worst)", "Selection sort"], 1],
  ["js", "Which keyword declares a block-scoped variable that can be reassigned?", ["var", "let", "const", "static"], 1],
  ["js", "What does Array.map() return?", ["A new array", "The first element", "A boolean", "Nothing"], 0],
  ["js", "What does 'await' do?", ["Pauses an async function until a promise settles", "Deletes a promise", "Creates a loop", "Imports a module"], 0],
  ["react", "What is a React component?", ["A reusable piece of UI", "A CSS file", "A database", "A server"], 0],
  ["react", "Which hook stores state in a function component?", ["useEffect", "useState", "useRef only", "useServer"], 1],
  ["react", "Props are...", ["Data passed from parent to child", "Local private state only", "A CSS feature", "Database rows"], 0],
  ["sql", "Which SQL statement reads rows from a table?", ["INSERT", "SELECT", "UPDATE", "DROP"], 1],
  ["sql", "What does a JOIN do?", ["Combines rows from related tables", "Deletes a table", "Sorts a column", "Creates an index only"], 0],
  ["sql", "A primary key...", ["Uniquely identifies each row", "Is always text", "Allows duplicates", "Is a type of join"], 0],
  ["api", "Which HTTP method is normally used to create a resource?", ["GET", "POST", "DELETE", "HEAD"], 1],
  ["api", "Which status code means 'Not Found'?", ["200", "301", "404", "500"], 2],
  ["api", "JSON is...", ["A text format for structured data", "A database engine", "A programming language", "A web server"], 0],
  ["backend", "Why should passwords be hashed before storing?", ["So they cannot be read if the database leaks", "To make them shorter", "To make login slower for users", "It is not necessary"], 0],
  ["backend", "What is middleware in a web framework?", ["Code that runs between a request and the final handler", "A type of database", "A CSS tool", "A browser plugin"], 0],
  ["backend", "Why validate input on the server even if the browser validates it?", ["Browser checks can be bypassed", "Servers are faster", "Browsers cannot validate", "It is optional"], 0],
  ["python", "Which Python structure stores key-value pairs?", ["list", "dict", "tuple", "range"], 1],
  ["python", "What does len([1, 2, 3]) return?", ["2", "3", "4", "Error"], 1],
  ["python", "How do you start a function definition in Python?", ["function f():", "def f():", "func f():", "define f():"], 1],
  ["ml", "What is overfitting?", ["A model memorising training data and generalising poorly", "A model that is too small", "Training with no data", "A faster training method"], 0],
  ["ml", "Which task predicts a continuous number?", ["Regression", "Classification", "Clustering labels", "Sorting"], 0],
  ["ml", "Why split data into train and test sets?", ["To measure performance on unseen data", "To make training faster", "To remove outliers", "To save disk space"], 0],
  ["ai", "AI-generated code should be...", ["Reviewed and tested before use", "Trusted without checking", "Never used", "Only used in production"], 0],
  ["ai", "Which prompt usually gets better code from an AI tool?", ["One with clear requirements, inputs and constraints", "Just 'make app'", "A single random word", "An empty prompt"], 0],
  ["ai", "AI suggests code using a library function you don't recognise. Best next step?", ["Check the official docs that it exists and behaves that way", "Ship it immediately", "Delete the library", "Ask the AI to repeat itself"], 0],
];

// [skillId, title, type, difficulty, duration, description]
export const resourceSeed: [string, string, string, string, string, string][] = [
  ["fundamentals", "Programming Basics for Beginners", "Course", "Beginner", "5 hours", "Variables, loops and functions with hands-on exercises."],
  ["git", "Git & GitHub Crash Course", "Video", "Beginner", "1 hour", "Commit, branch and open your first pull request."],
  ["web", "HTML & CSS in a Weekend", "Course", "Beginner", "6 hours", "Build and style a responsive page."],
  ["oop", "OOP from Zero: Classes & Objects", "Course", "Intermediate", "6 hours", "Build a small library system using classes."],
  ["oop", "Inheritance and Polymorphism Explained", "Video", "Intermediate", "45 min", "How classes share and override behaviour."],
  ["ds", "Data Structures Visualised", "Article", "Intermediate", "40 min", "Stacks, queues and hash maps with diagrams."],
  ["algorithms", "Big-O Made Simple", "Video", "Intermediate", "30 min", "Understand time complexity quickly."],
  ["js", "Modern JavaScript Essentials", "Course", "Intermediate", "8 hours", "ES6, DOM and async programming."],
  ["react", "React for Beginners", "Course", "Intermediate", "6 hours", "Components, state and hooks by building a small app."],
  ["sql", "SQL Basics: Queries and Joins", "Course", "Intermediate", "5 hours", "From SELECT to multi-table JOINs."],
  ["sql", "SQL Practice Problems", "Practice", "Intermediate", "3 hours", "Practise queries on a sample database."],
  ["api", "REST API Fundamentals", "Article", "Intermediate", "25 min", "HTTP methods, JSON and status codes."],
  ["backend", "Build a REST API with Node & Express", "Course", "Advanced", "8 hours", "Routing, validation, auth and a database."],
  ["python", "Python for Beginners", "Course", "Beginner", "6 hours", "Core Python and its data libraries."],
  ["ml", "Intro to Machine Learning", "Course", "Advanced", "10 hours", "Train and evaluate your first models."],
  ["ai", "Working Effectively with AI Coding Tools", "Article", "Intermediate", "20 min", "Prompting, reviewing and verifying AI-generated code."],
];
