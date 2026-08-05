// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 5
// =============================================================================
//
// TASK: Fibonacci Sequence Generator
//
// The Fibonacci sequence is a series of numbers where each number is the sum
// of the two numbers before it:
//
//   0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...
//
// Write a JavaScript program with TWO parts, each implemented as a function.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_05_fibonacci_sequence.js
//
// -----------------------------------------------------------------------------
// PART A — Print the First N Terms
// -----------------------------------------------------------------------------
// - Ask the user how many terms (N) to display.
// - Print the first N numbers of the Fibonacci sequence on one line.
//
// Example:
//   How many terms? 7
//   Fibonacci sequence: 0 1 1 2 3 5 8
//
// -----------------------------------------------------------------------------
// PART B — Check if a Number Belongs to the Sequence
// -----------------------------------------------------------------------------
// - Ask the user to enter a number.
// - Determine whether that number is a Fibonacci number.
// - Print an appropriate message.
//
// Example:
//   Enter a number to check: 13
//   13 is a Fibonacci number.
//
//   Enter a number to check: 20
//   20 is NOT a Fibonacci number.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use a loop (not recursion) to generate the sequence in both parts.
// - N must be a positive integer. If it is not, print an error message.
// - Each part must be implemented in its own function (see scaffold below).
//

//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================
const readlineSync = require('readline-sync');

// FIBONACCI FUNCTIONS


/**
 * PART A: Generates an array containing the first N Fibonacci numbers.
 * 
 * @param {number} n - The number of terms to generate (must be > 0).
 * @returns {number[]|null} Array of Fibonacci terms or null if invalid.
 */
function getFibonacciSequence(n) {
  if (!Number.isInteger(n) || n <= 0) {
    return null;
  }

  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    const nextTerm = sequence[i - 1] + sequence[i - 2];
    sequence.push(nextTerm);
  }

  return sequence;
}

/**
 * PART B: Checks if a given non-negative integer is a Fibonacci number using a loop.
 * 
 * @param {number} num - The non-negative number to test.
 * @returns {boolean} True if the number is in the sequence, false otherwise.
 */
function isFibonacciNumber(num) {
  // Edge cases: Negative numbers or non-integers cannot be in the standard sequence
  if (isNaN(num) || num < 0 || !Number.isInteger(num)) {
    return false;
  }

  if (num === 0 || num === 1) {
    return true;
  }

  let prev = 0;
  let curr = 1;

  while (curr < num) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }

  return curr === num;
}

// MAIN PROGRAM EXECUTION


function main() {
  console.log("==========================================");
  console.log("       FIBONACCI SEQUENCE GENERATOR       ");
  console.log("==========================================");
  console.log("1. Generate first N terms (Part A)");
  console.log("2. Check if a number is Fibonacci (Part B)");
  console.log("==========================================");

  const choice = readlineSync.question("Select an option (1 or 2): ").trim();

  if (choice === '1') {
    console.log("\n--- PART A: PRINT FIRST N TERMS ---");
    const rawInput = readlineSync.question("How many terms? ");
    const n = Number(rawInput);

    const sequence = getFibonacciSequence(n);

    if (sequence === null) {
      console.log("Error: N must be a positive integer.");
    } else {
      console.log(`Fibonacci sequence: ${sequence.join(' ')}`);
    }

  } else if (choice === '2') {
    console.log("\n--- PART B: CHECK FIBONACCI NUMBER ---");
    const rawInput = readlineSync.question("Enter a number to check: ");
    const num = Number(rawInput);

    if (isNaN(num) || num < 0) {
      console.log("Error: Please enter a non-negative integer.");
      return;
    }

    const isFib = isFibonacciNumber(num);

    if (isFib) {
      console.log(`${num} is a Fibonacci number.`);
    } else {
      console.log(`${num} is NOT a Fibonacci number.`);
    }

  } else {
    console.log("Invalid selection. Please run the program again and enter 1 or 2.");
  }
}

main();

