// 2D Array – Spiral Traversal
// Question: 1
// Write a program to print all elements of a 2D array in spiral order (clockwise).
// Input:

const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
];

let left = 0;
let right = matrix.length - 1;
let top = 0;
let bottom = matrix.length - 1;
let result = [];
while (left <= right && top <= bottom) {
  for (let i = left; i <= right; i++) {
    result.push(matrix[top][i]);
  }
  top++;
  for (let i = top; i <= bottom; i++) {
    result.push(matrix[i][right]);
  }
  right--;
  if (top <= bottom) {
    for (let i = right; i >= left; i--) {
      result.push(matrix[bottom][i]);
    }
    bottom--;
  }
  if (top <= bottom) {
    for (let i = bottom; i >= top; i--) {
      result.push(matrix[i][left]);
    }
    left++;
  }
}
console.log(result)

// Array of Objects – Group by Department
// Question: 2
// You are given an array of employee objects. Write a program to group employees by
// department and count how many employees belong to each department.

const employees = [
  { name: "Amit", dept: "IT" },
  { name: "Riya", dept: "HR" },
  { name: "Meena", dept: "IT" },
  { name: "Sohan", dept: "Finance" },
  { name: "Raj", dept: "HR" },
];

let freq = {};

for (let i = 0; i < employees.length; i++) {
  if (freq[employees[i].dept]) {
    freq[employees[i].dept]++;
  } else {
    freq[employees[i].dept] = 1;
  }
}

console.log(freq);

// Flag Logic – Detect Increasing Pattern
// Question: 3
// Use a flag variable to check if all rows in a 2D array are strictly increasing (each number
// greater than the previous in that row).

const arr = [
  [1, 3, 5],
  [2, 4, 8],
  [10, 11, 12],
];

let strictlyIncreasing = true;

for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr.length - 1; j++) {
    let subArrays = arr[i];
    if (subArrays[j] > subArrays[j + 1]) {
      strictlyIncreasing = false;
      break;
    }
  }
}

if (strictlyIncreasing) {
  console.log("All rows are strictly increasing");
} else {
  console.log("Not strictly increasing");
}


// ️String Manipulation – Longest Word
// Question: 4
// Write a program to find the longest word in a given string.
// Ignore punctuation and handle multiple spaces properly.


// ️Array of Objects + String – Filter & Sort
// Question: 5
// Write a program to filter students whose names include a given substring (case
// insensitive) and then sort them alphabetically by name.
// Input:

const students = [
  { name: "Swaraj", score: 85 },
  { name: "Rohit", score: 90 },
  { name: "Samiksha", score: 88 },
  { name: "Samar", score: 92 },
  { name: "Anchal", score: 80 },
];

const keyword = "sa";

let newStudents = students.filter((student) =>student.name.toLowerCase().includes(keyword.toLowerCase())
);

console.log(newStudents);
