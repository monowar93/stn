// 1. Array Filtering and Mapping

const people = [
  { name: "Alice", age: 25, gender: "female" },
  { name: "Bob", age: 30, gender: "male" },
  { name: "John", age: 28, gender: "male" },
];

const result = people.filter((p) => p.gender !== "female").map((p) => p.name);

console.log(result);

// 2. Object Manipulation

const books = [
  { title: "Book A", author: "Author A", year: 2020 },
  { title: "Book B", author: "Author B", year: 2022 },
];

const titles = books.map((book) => book.title);
console.log(titles);

// 3. Function Composition

const square = (n) => n * n;
const double = (n) => n * 2;
const addFive = (n) => n + 5;

const composed = (n) => addFive(double(square(n)));
console.log(composed(3));

// 4. Sorting Objects

const cars = [
  { make: "Toyota", year: 2018 },
  { make: "BMW", year: 2022 },
  { make: "Audi", year: 2020 },
];

cars.sort((a, b) => a.year - b.year);
console.log(cars);

// 5. Find and Modify
const persons = [
  { name: "Alex", age: 25 },
  { name: "Bob", age: 30 },
];

const updateAge = (arr, name, newAge) => {
  return arr.map((p) => (p.name === name ? { ...p, age: newAge } : p));
};

console.log(updateAge(persons, "Bob", 35));

// 6. Array Reduction
const numbers = [1, 2, 3, 4, 6, 7];

const sumEven = numbers.reduce((sum, n) => {
  return n % 2 === 0 ? sum + n : sum;
}, 0);

console.log(sumEven);

// 7. Leap Year Checker
const isLeapYear = (year) =>
  (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

console.log(isLeapYear(2024));
