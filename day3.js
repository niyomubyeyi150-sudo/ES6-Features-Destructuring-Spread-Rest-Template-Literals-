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

