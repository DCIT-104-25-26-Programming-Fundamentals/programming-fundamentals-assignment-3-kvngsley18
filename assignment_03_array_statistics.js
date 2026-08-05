// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 3
// =============================================================================
//
// TASK: Array Statistics Calculator
//
// Write a JavaScript program that reads a collection of numbers from the user
// and computes key statistical values using separate functions.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_03_array_statistics.js
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT / OUTPUT EXAMPLE
// -----------------------------------------------------------------------------
//
//   How many numbers? 5
//   Enter number 1: 4
//   Enter number 2: 7
//   Enter number 3: 2
//   Enter number 4: 9
//   Enter number 5: 1
//
//   Results:
//   Sum:     23
//   Average: 4.6
//   Maximum: 9
//   Minimum: 1
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - You MUST implement each calculation in its own function (see scaffold).
// - You may NOT use JavaScript's built-in array methods like reduce(),
//   Math.max(), or Math.min(). Implement the logic yourself using loops.
// - N must be a positive integer. If the user enters 0 or a negative number,
//   print an error message and stop.
//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================


const readlineSync = require('readline-sync');

/**
 * Calculates the sum of all numbers in an array.
 * @param {number[]} arr - Array of numbers
 * @returns {number} The sum
 */
function getSum(arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
}

/**
 * Calculates the average (mean) of an array of numbers.
 * @param {number[]} arr - Array of numbers
 * @returns {number} The average
 */
function getAverage(arr) {
  return getSum(arr) / arr.length;
}

/**
 * Finds the maximum number in an array.
 * @param {number[]} arr - Array of numbers
 * @returns {number} The maximum value
 */
function getMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

/**
 * Finds the minimum number in an array.
 * @param {number[]} arr - Array of numbers
 * @returns {number} The minimum value
 */
function getMin(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}


function main() {
  const countInput = readlineSync.question("How many numbers? ");
  const count = parseInt(countInput, 10);

  if (isNaN(count) || count <= 0) {
    console.log("Error: Please enter a positive integer for the count.");
    return;
  }

  const numbers = [];

  for (let i = 1; i <= count; i++) {
    let numInput = readlineSync.question(`Enter number ${i}: `);
    let num = parseFloat(numInput);

    while (isNaN(num)) {
      console.log("Invalid entry. Please enter a valid number.");
      numInput = readlineSync.question(`Enter number ${i}: `);
      num = parseFloat(numInput);
    }

    numbers.push(num);
  }

  const sum = getSum(numbers);
  const average = getAverage(numbers);
  const max = getMax(numbers);
  const min = getMin(numbers);

  console.log("\nResults:");
  console.log(`Sum:     ${sum}`);
  console.log(`Average: ${average}`);
  console.log(`Maximum: ${max}`);
  console.log(`Minimum: ${min}`);
}

// Execute the program
main();