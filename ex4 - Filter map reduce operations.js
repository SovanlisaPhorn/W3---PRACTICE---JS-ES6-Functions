let numbers = [1, 2, 3, 4, 5];

// Write the function to filter out even numbers from an array
function filterEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}

// Function to map array elements to their squared values
function squareNumbers(arr) {
  return arr.map(num => num * num);
}

// Function to compute the sum of array elements
function sumArray(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

console.log("Even numbers:", filterEvenNumbers(numbers)); // [2, 4]
console.log("Squared numbers:", squareNumbers(numbers)); // [1, 4, 9, 16, 25]
console.log("Sum of numbers:", sumArray(numbers)); // 15