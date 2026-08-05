// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 9
// =============================================================================
//
// TASK: Console-Based Simple Calculator
//
// Build a calculator program that runs in the console and performs basic
// arithmetic operations based on the user's input.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_09_simple_calculator.js
//
// -----------------------------------------------------------------------------
// OPERATIONS YOUR CALCULATOR MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Addition          ( + )    e.g.  10 + 3  =  13
//   2. Subtraction       ( - )    e.g.  10 - 3  =  7
//   3. Multiplication    ( * )    e.g.  10 * 3  =  30
//   4. Division          ( / )    e.g.  10 / 3  =  3.33
//   5. Modulus           ( % )    e.g.  10 % 3  =  1  (remainder)
//   6. Exponentiation    ( ** )   e.g.  2 ** 8  =  256
//   7. Quit
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ============================
//        SIMPLE CALCULATOR
//   ============================
//   1. Addition
//   2. Subtraction
//   3. Multiplication
//   4. Division
//   5. Modulus
//   6. Exponentiation
//   7. Quit
//   Select an operation (1-7):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Select an operation (1-7): 4
//   Enter first number : 10
//   Enter second number: 3
//   Result: 10 / 3 = 3.33
//
//   Select an operation (1-7): 4
//   Enter first number : 5
//   Enter second number: 0
//   Error: Cannot divide by zero.
//
//   Select an operation (1-7): 7
//   Goodbye!
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Each arithmetic operation MUST be written as its own function.
// - Use a loop so the calculator keeps running until the user selects Quit.
// - Division by zero must be caught and handled with a clear error message
//   (do NOT let the program crash).
// - Display results to 2 decimal places using .toFixed(2).
// - Handle invalid menu choices gracefully.
//

//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

// ARITHMETIC OPERATION FUNCTIONS

/**
 * Adds two numbers.
 * @param {number} a 
 * @param {number} b 
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtracts the second number from the first number.
 * @param {number} a 
 * @param {number} b 
 * @returns {number}
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Multiplies two numbers.
 * @param {number} a 
 * @param {number} b 
 * @returns {number}
 */
function multiply(a, b) {
  return a * b;
}

/**
 * Divides the first number by the second number.
 * @param {number} a 
 * @param {number} b 
 * @returns {number|null} Quotient or null if dividing by zero
 */
function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

/**
 * Computes the modulus (remainder) of the first number divided by the second.
 * @param {number} a 
 * @param {number} b 
 * @returns {number|null} Remainder or null if modulo by zero
 */
function modulus(a, b) {
  if (b === 0) return null;
  return a % b;
}

/**
 * Raises the base number to the exponent power.
 * @param {number} base 
 * @param {number} exp 
 * @returns {number}
 */
function power(base, exp) {
  return base ** exp;
}

// HELPER FUNCTIONS



function displayMenu() {
  console.log("\n============================");
  console.log("      SIMPLE CALCULATOR     ");
  console.log("============================");
  console.log("1. Addition       ( + )");
  console.log("2. Subtraction    ( - )");
  console.log("3. Multiplication ( * )");
  console.log("4. Division       ( / )");
  console.log("5. Modulus        ( % )");
  console.log("6. Exponentiation ( ** )");
  console.log("7. Quit");
}

/**
 * Prompts the user to enter a valid numeric value.
 * @param {string} promptText - Message displayed to the user
 * @returns {number} Validated number
 */
function getNumberInput(promptText) {
  while (true) {
    const input = readlineSync.question(promptText).trim();
    const num = parseFloat(input);
    if (!isNaN(num)) {
      return num;
    }
    console.log("  Error: Invalid input. Please enter a valid number.");
  }
}

/**
 * Formats results neatly, applying .toFixed(2) only if the number has decimals.
 * @param {number} val 
 * @returns {string}
 */
function formatResult(val) {
  return Number.isInteger(val) ? val.toString() : val.toFixed(2);
}
// MAIN PROGRAM EXECUTION


function main() {
  let running = true;

  while (running) {
    displayMenu();
    const choice = readlineSync.question("Select an operation (1-7): ").trim();

    if (choice === '7') {
      console.log("\nGoodbye!");
      running = false;
      continue;
    }

    if (!['1', '2', '3', '4', '5', '6'].includes(choice)) {
      console.log("Error: Invalid choice. Please select an option between 1 and 7.");
      continue;
    }

   
    const num1 = getNumberInput("Enter first number : ");
    const num2 = getNumberInput("Enter second number: ");

    let result = null;
    let operatorSymbol = '';

    switch (choice) {
      case '1':
        result = add(num1, num2);
        operatorSymbol = '+';
        break;
      case '2':
        result = subtract(num1, num2);
        operatorSymbol = '-';
        break;
      case '3':
        result = multiply(num1, num2);
        operatorSymbol = '*';
        break;
      case '4':
        result = divide(num1, num2);
        operatorSymbol = '/';
        break;
      case '5':
        result = modulus(num1, num2);
        operatorSymbol = '%';
        break;
      case '6':
        result = power(num1, num2);
        operatorSymbol = '**';
        break;
    }

    if (result === null) {
      console.log("Error: Cannot divide by zero.");
    } else {
      console.log(`Result: ${num1} ${operatorSymbol} ${num2} = ${formatResult(result)}`);
    }
  }
}

main();