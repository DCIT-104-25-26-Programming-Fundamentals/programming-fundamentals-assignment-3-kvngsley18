// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 4
// =============================================================================
//
// TASK: Matrix Operations
//
// Write a JavaScript program that performs three operations on matrices
// (2D arrays), each implemented in its own function.
//
// In JavaScript, a matrix is represented as an array of arrays:
//   let matrix = [[1, 2, 3], [4, 5, 6]];   // 2 rows, 3 columns
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_04_matrix_operations.js
//
// -----------------------------------------------------------------------------
// PART A — Transpose a Matrix
// -----------------------------------------------------------------------------
// - Read an M x N matrix from the user.
// - Compute and display its transpose (rows become columns, columns become rows).
//
// Example (2 x 3 input):
//
//   Original Matrix:      Transposed Matrix:
//   1  2  3               1  4
//   4  5  6               2  5
//                         3  6
//
// -----------------------------------------------------------------------------
// PART B — Add Two Matrices
// -----------------------------------------------------------------------------
// - Read two matrices of exactly the same size (M x N).
// - Compute their element-wise sum and display the result.
//
// -----------------------------------------------------------------------------
// PART C — Multiply Two Matrices
// -----------------------------------------------------------------------------
// - Read matrix A of size M x N and matrix B of size N x P.
//   (Number of COLUMNS in A must equal number of ROWS in B.)
// - Compute and display the matrix product A x B (result is M x P).
//
// -----------------------------------------------------------------------------
// EXPECTED INPUT FORMAT
// -----------------------------------------------------------------------------
// When entering a row, the user types all values on one line separated by spaces:
//
//   Enter number of rows: 2
//   Enter number of columns: 3
//   Enter row 1: 1 2 3
//   Enter row 2: 4 5 6
//
// Hint: Use row.split(' ').map(Number) to convert a line of text into an array
// of numbers.
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Use nested loops for all operations (no external libraries).
// - Each operation must be in its own function (see scaffold below).
// - Display each matrix in a neat, aligned grid format.
// - Tip: Complete Part A first, then Parts B and C.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');


// HELPER FUNCTIONS (Input & Printing)


/**
 * Prompts the user to input a matrix row by row.
 * @param {number} rows - Number of rows (M)
 * @param {number} cols - Number of columns (N)
 * @param {string} label - Optional label for prompting (e.g. "Matrix A")
 * @returns {number[][]} The constructed M x N matrix
 */
function readMatrix(rows, cols, label = '') {
  const prefix = label ? `${label} - ` : '';
  const matrix = [];

  for (let i = 0; i < rows; i++) {
    let validRow = false;
    while (!validRow) {
      const input = readlineSync.question(`  ${prefix}Enter row ${i + 1}: `);
      const parsedRow = input.trim().split(/\s+/).map(Number);

      if (parsedRow.length !== cols || parsedRow.some(isNaN)) {
        console.log(`  Invalid input. Please enter exactly ${cols} numbers separated by spaces.`);
      } else {
        matrix.push(parsedRow);
        validRow = true;
      }
    }
  }

  return matrix;
}

/**
 * Displays a matrix in a neatly aligned grid format.
 * @param {number[][]} matrix - Matrix to display
 */
function printMatrix(matrix) {
  for (let i = 0; i < matrix.length; i++) {
    const rowString = matrix[i]
      .map(num => String(num).padStart(5, ' '))
      .join('');
    console.log(`  ${rowString}`);
  }
}

// MATRIX OPERATIONS


/**
 * PART A: Computes the transpose of an M x N matrix.
 * @param {number[][]} matrix - An M x N matrix
 * @returns {number[][]} An N x M transposed matrix
 */
function transposeMatrix(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = [];

  for (let j = 0; j < cols; j++) {
    const newRow = [];
    for (let i = 0; i < rows; i++) {
      newRow.push(matrix[i][j]);
    }
    result.push(newRow);
  }

  return result;
}

/**
 * PART B: Adds two matrices of identical dimensions (M x N).
 * @param {number[][]} matrixA - M x N matrix
 * @param {number[][]} matrixB - M x N matrix
 * @returns {number[][]} Element-wise sum (M x N matrix)
 */
function addMatrices(matrixA, matrixB) {
  const rows = matrixA.length;
  const cols = matrixA[0].length;
  const result = [];

  for (let i = 0; i < rows; i++) {
    const row = [];
    for (let j = 0; j < cols; j++) {
      row.push(matrixA[i][j] + matrixB[i][j]);
    }
    result.push(row);
  }

  return result;
}

/**
 * PART C: Multiplies an M x N matrix by an N x P matrix.
 * @param {number[][]} matrixA - M x N matrix
 * @param {number[][]} matrixB - N x P matrix
 * @returns {number[][]} Resulting M x P matrix product
 */
function multiplyMatrices(matrixA, matrixB) {
  const m = matrixA.length;
  const n = matrixA[0].length;
  const p = matrixB[0].length;
  const result = [];

  for (let i = 0; i < m; i++) {
    const row = [];
    for (let j = 0; j < p; j++) {
      let sum = 0;
      for (let k = 0; k < n; k++) {
        sum += matrixA[i][k] * matrixB[k][j];
      }
      row.push(sum);
    }
    result.push(row);
  }

  return result;
}

// MAIN PROGRAM EXECUTION


function main() {
  console.log("==========================================");
  console.log("          MATRIX OPERATIONS MENU          ");
  console.log("==========================================");
  console.log("1. Transpose a Matrix (Part A)");
  console.log("2. Add Two Matrices (Part B)");
  console.log("3. Multiply Two Matrices (Part C)");
  console.log("==========================================");

  const choice = readlineSync.question("Choose an operation (1-3): ").trim();

  switch (choice) {
    case '1': {
      console.log("\n--- PART A: TRANSPOSE MATRIX ---");
      const rows = parseInt(readlineSync.question("Enter number of rows (M): "), 10);
      const cols = parseInt(readlineSync.question("Enter number of columns (N): "), 10);

      const matrix = readMatrix(rows, cols);
      
      console.log("\nOriginal Matrix:");
      printMatrix(matrix);

      const transposed = transposeMatrix(matrix);
      console.log("\nTransposed Matrix:");
      printMatrix(transposed);
      break;
    }

    case '2': {
      console.log("\n--- PART B: ADD MATRICES ---");
      const rows = parseInt(readlineSync.question("Enter number of rows: "), 10);
      const cols = parseInt(readlineSync.question("Enter number of columns: "), 10);

      console.log("\nMatrix A Input:");
      const matrixA = readMatrix(rows, cols, "Matrix A");

      console.log("\nMatrix B Input:");
      const matrixB = readMatrix(rows, cols, "Matrix B");

      console.log("\nMatrix A:");
      printMatrix(matrixA);

      console.log("\nMatrix B:");
      printMatrix(matrixB);

      const sumMatrix = addMatrices(matrixA, matrixB);
      console.log("\nSum (A + B):");
      printMatrix(sumMatrix);
      break;
    }

    case '3': {
      console.log("\n--- PART C: MULTIPLY MATRICES ---");
      const m = parseInt(readlineSync.question("Enter rows for Matrix A (M): "), 10);
      const n = parseInt(readlineSync.question("Enter cols for Matrix A / rows for Matrix B (N): "), 10);
      const p = parseInt(readlineSync.question("Enter cols for Matrix B (P): "), 10);

      console.log(`\nMatrix A Input (${m}x${n}):`);
      const matrixA = readMatrix(m, n, "Matrix A");

      console.log(`\nMatrix B Input (${n}x${p}):`);
      const matrixB = readMatrix(n, p, "Matrix B");

      console.log("\nMatrix A:");
      printMatrix(matrixA);

      console.log("\nMatrix B:");
      printMatrix(matrixB);

      const productMatrix = multiplyMatrices(matrixA, matrixB);
      console.log("\nProduct (A x B):");
      printMatrix(productMatrix);
      break;
    }

    default:
      console.log("Invalid choice. Please run the program again and select 1, 2, or 3.");
  }
}


main();