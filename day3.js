//1. From const rgb = [255, 128, 0], destructure red, green, blue.
const rgb = [255, 128, 0];
const [red, green, blue] = rgb;


console.log("\n========== QUESTION 1 ==========");
console.log("Red:", red);
console.log("Green:", green);
console.log("Blue:", blue);

// 2. From ["gold", "silver", "bronze", "4th", "5th"] get the top three and the rest in others.
const medals = ["gold", "silver", "bronze", "4th", "5th"];
const [first, second, third, ...others] = medals;

console.log("\n========== QUESTION 2 ==========");
console.log(first);
console.log(second);
console.log(third);
console.log(others);

// From const movie = { title: "Inkotanyi", year: 2023, rating: { imdb: 8.1 } } get title, year, and imdb rating.
const  movie ={ title:"Inkotanyi", year: 2023, rating: { imdb: 8.1 } };
const { title, year:realeaseYear, rating: { imdb }, director ="Unknown"} = movie;

console.log(title);
console.log(realeaseYear);
console.log(imdb);
console.log(director);

// 4. Write describePlace({ name, district, population = "unknown" }).

function describePlace({ name, district, population = "unknown" }) {
  console.log(`Place: ${name}`);
  console.log(`District: ${district}`);
  console.log(`Population: ${population}`);
}
console.log("\n========== QUESTION 4 ==========");
// First place
describePlace({
  name: "Kigali",
  district: "Nyarugenge",
  population: 400000
});

// Second place (population is not provided)
describePlace({
  name: "Musanze",
  district: "Musanze"
});


 // 5. Use Object.entries + destructuring in a for...of to print a scores object.

const scores = {
  Nadine: 90,
  Alice: 85,
  Eric: 78,
  Diane: 95
};

console.log("\n========== QUESTION 5 ==========");

for (const [name, score] of Object.entries(scores)) {
  console.log(`${name}: ${score}`);
}


// 6. Swap two variables with destructuring.

let a = 10;
let b = 20;

console.log("\n========== QUESTION 6 ==========");

console.log("Before swapping:");
console.log("a:", a);
console.log("b:", b);

[a, b] = [b, a];

console.log("After swapping:");
console.log("a:", a);
console.log("b:", b);

// part 2

// 7. Merge two arrays and remove duplicates.

const firstArray = [1, 2, 3, 4];
const secondArray = [3, 4, 5, 6];

const mergedArray = [...new Set([...firstArray, ...secondArray])];

console.log("\n========== QUESTION 7 ==========");
console.log("First array:", firstArray);
console.log("Second array:", secondArray);
console.log("Merged array without duplicates:", mergedArray);



// 8. Merge defaults and userPrefs objects so user preferences win.

const defaults = {
  theme: "light",
  language: "English",
  fontSize: 14,
  notifications: true
};

const userPrefs = {
  theme: "dark",
  fontSize: 18
};

const finalPrefs = {
  ...defaults,
  ...userPrefs
};

console.log("\n========== QUESTION 8 ==========");
console.log("Default preferences:", defaults);
console.log("User preferences:", userPrefs);
console.log("Final preferences:", finalPrefs);


// 9. Remove the password property from a user object without delete.

const user = {
  id: 1,
  name: "Nadine",
  email: "nadine@example.com",
  password: "secret123"
};

const { password, ...safeUser } = user;

console.log("\n========== QUESTION 9 ==========");
console.log("Original user:", user);
console.log("User without password:", safeUser);


// 10. Task functions using immutable updates.

let tasks = [
  { id: 1, text: "Learn JavaScript", completed: false },
  { id: 2, text: "Practice React", completed: false },
  { id: 3, text: "Build a project", completed: true }
];

// Add a new task
const addTask = (tasks, task) => [...tasks, task];

// Remove a task by ID
const removeTask = (tasks, id) => tasks.filter(task => task.id !== id);

// Toggle a task's completed status
const toggleTask = (tasks, id) =>
  tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

// Rename a task by ID
const renameTask = (tasks, id, text) =>
  tasks.map(task =>
    task.id === id ? { ...task, text } : task
  );

console.log("\n========== QUESTION 10 ==========");

console.log("Original tasks:", tasks);
// Add a task
tasks = addTask(tasks, {
  id: 4,
  text: "Learn destructuring",
  completed: false
});
console.log("After adding:", tasks);

// Remove a task
tasks = removeTask(tasks, 2);
console.log("After removing task 2:", tasks);

// Toggle task 1
tasks = toggleTask(tasks, 1);
console.log("After toggling task 1:", tasks);

// Rename task 3
tasks = renameTask(tasks, 3, "Complete JavaScript classwork");
console.log("After renaming task 3:", tasks);

