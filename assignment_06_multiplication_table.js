// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 6
// =============================================================================
//
// TASK: Multiplication Table Generator
//
// Write a JavaScript program that generates multiplication tables using loops
// and functions.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_06_multiplication_table.js
//
// -----------------------------------------------------------------------------
// PART A — Single Table
// -----------------------------------------------------------------------------
// - Ask the user to enter a number.
// - Print the multiplication table for that number from 1 to 12.
//
// Expected output (if user enters 5):
//
//   Multiplication Table for 5:
//   5  x  1  =  5
//   5  x  2  =  10
//   5  x  3  =  15
//   ...
//   5  x  12 =  60
//
// -----------------------------------------------------------------------------
// PART B — Bonus: Tables from 1 to N
// -----------------------------------------------------------------------------
// - Ask the user to enter a number N.
// - Print the full multiplication table for every number from 1 to N.
// - Add a separator line (e.g. "---") between each table.
//
// Expected output (if user enters 3):
//
//   Multiplication Table for 1:
//   1  x  1  =  1
//   ...
//   1  x  12 =  12
//   ---------------------------
//   Multiplication Table for 2:
//   2  x  1  =  2
//   ...
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - N must be a positive integer. If the user enters an invalid value,
//   print an error message and stop.
// - Each part must be in its own function (see scaffold below).
// - Complete Part A before attempting Part B.

//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

// MULTIPLICATION TABLE FUNCTIONS


/**
 * PART A: Prints the multiplication table for a single number from 1 to 12.
 * 
 * @param {number} num - The number to generate the table for.
 */
function printSingleTable(num) {
  console.log(`\nMultiplication Table for ${num}:`);
  
  for (let i = 1; i <= 12; i++) {
    // Format output with padding for alignment
    const multiplier = String(i).padStart(2, ' ');
    const product = num * i;
    console.log(`  ${num}  x  ${multiplier}  =  ${product}`);
  }
}

/**
 * PART B: Prints full multiplication tables for every number from 1 to N.
 * 
 * @param {number} n - The maximum number to generate tables up to.
 */
function printMultipleTables(n) {
  for (let i = 1; i <= n; i++) {
    printSingleTable(i);
    if (i < n) {
      console.log("  ---------------------------");
    }
  }
}

// MAIN PROGRAM EXECUTION


function main() {
  console.log("==========================================");
  console.log("      MULTIPLICATION TABLE GENERATOR      ");
  console.log("==========================================");
  console.log("1. Single Table (Part A)");
  console.log("2. Tables from 1 to N (Part B)");
  console.log("==========================================");

  const choice = readlineSync.question("Select an option (1 or 2): ").trim();

  if (choice === '1') {
    console.log("\n--- PART A: SINGLE TABLE ---");
    const rawInput = readlineSync.question("Enter a number: ");
    const num = Number(rawInput);

    // Input Validation
    if (isNaN(num) || !Number.isInteger(num) || num <= 0) {
      console.log("Error: Please enter a valid positive integer.");
      return;
    }

    printSingleTable(num);

  } else if (choice === '2') {
    console.log("\n--- PART B: TABLES FROM 1 TO N ---");
    const rawInput = readlineSync.question("Enter N: ");
    const n = Number(rawInput);

    // Input Validation
    if (isNaN(n) || !Number.isInteger(n) || n <= 0) {
      console.log("Error: Please enter a valid positive integer.");
      return;
    }

    printMultipleTables(n);

  } else {
    console.log("Invalid choice. Please run the program again and select 1 or 2.");
  }
}

main();
