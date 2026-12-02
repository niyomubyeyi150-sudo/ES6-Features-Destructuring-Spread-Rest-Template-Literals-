# Week 5  Day 3: Refactor to Modern JavaScript

## Part 1 Destructuring Drills (20 minutes)

**File:** `day3.js`

This part focuses on extracting values from arrays and objects using destructuring.

### Exercises

1. **Array Destructuring**

   From `const rgb = [255, 128, 0]`, destructure the values into `red`, `green`, and `blue`.

2. **Array Destructuring with Rest**

   From `["gold", "silver", "bronze", "4th", "5th"]`, get the top three positions and store the remaining values in `others`.

3. **Nested Object Destructuring**

   From the movie object:

   ```javascript
   const movie = {
     title: "Inkotanyi",
     year: 2023,
     rating: {
       imdb: 8.1
     }
   };
   ```

   Extract:
   - `title`
   - `year` renamed to `releaseYear`
   - Nested `imdb` rating
   - `director` with a default value of `"Unknown"`

4. **Function Parameter Destructuring**

   Write a `describePlace()` function using destructured parameters:

   ```javascript
   describePlace({ name, district, population = "unknown" })
   ```

5. **Object.entries() and Destructuring**

   Use `Object.entries()` with destructuring in a `for...of` loop to print a scores object.

6. **Swapping Variables**

   Swap two variables using destructuring.

---

## Part 2  Spread and Rest Drills (20 minutes)

This part focuses on using spread and rest operators to work with arrays, objects, and functions.

### Exercises

7. **Merge Arrays and Remove Duplicates**

   Merge two arrays and remove duplicate values.

8. **Merge Objects**

   Merge `defaults` and `userPrefs` objects so that user preferences take priority.

9. **Remove an Object Property**

   Remove the `password` property from a user object without using `delete`.

10. **Immutable Task Operations**

    Given an array of tasks, write the following functions:

    - `addTask()`
    - `removeTask(id)`
    - `toggleTask(id)`
    - `renameTask(id, text)`

    All operations must be immutable and written in one line each.

11. **Rest Parameters**

    Write an `average(...nums)` function using rest parameters to calculate the average of numbers.

---

## Part 3 Modules and Templates (35 minutes)

This part focuses on organizing JavaScript code into modules and generating HTML using template literals.

### Task 12 Product Cards Project

Create a Vite project with the following files:

```text
src/
├── data.js
├── templates.js
└── main.js
```

**data.js**
- Export an array containing six products.

**templates.js**
- Export a reusable `productCard` function.
- Use template literals.
- Use destructured parameters.

**main.js**
- Import the product data and `productCard` function.
- Render the product cards into a Tailwind CSS grid.

### Concepts Practiced

- JavaScript modules.
- Named exports and imports.
- Template literals.
- Destructured function parameters.
- Dynamic HTML rendering.
- Organizing code into reusable files.

---

## Task 13 Refactor the Week 4 To-Do App

**Project:** Imboni Community Planner

Refactor the existing Week 4 To-Do application using modern JavaScript features.

### Requirements

1. Move storage functions into a separate `storage.js` file.
2. Import the storage functions into `main.js`.
3. Use immutable update patterns when adding, removing, toggling, and renaming tasks.
4. Test that tasks are saved and remain available after refreshing the page.
5. Keep the application working after refactoring.

### Project Structure

```text
Imboni-Community-Planner/
└── src/
    ├── main.js
    ├── storage.js
    └── style.css
```

### Git Commit

Commit the completed refactoring using:

```bash
git add .
git commit -m "Refactor todo app with ES6+ features"
git push
```

---

## Technologies and Tools

- JavaScript (ES6+)
- HTML
- CSS
- Vite
- Tailwind CSS
- Git and GitHub
- Visual Studio Code
- Git Bash

## Learning Outcomes

By completing this classwork, I practiced:

- Array destructuring.
- Object destructuring.
- Nested destructuring.
- Default values.
- Spread and rest operators.
- Immutable array and object updates.
- Object.entries().
- JavaScript modules.
- Template literals.
- Dynamic rendering.
- Local storage.
- Refactoring existing applications.

