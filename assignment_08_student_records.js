// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 8
// =============================================================================
//
// TASK: Student Record Management System
//
// Build a console-based program that stores and manages student information.
// Each student is represented as a JavaScript object containing:
//
//   - name   : the student's full name  (string)
//   - id     : a unique student ID number (number, e.g. 20240001)
//   - scores : an array of scores from multiple assessments (e.g. [75, 88, 90])
//
// Example object:
//   { name: "Alice Mensah", id: 20240001, scores: [78, 85, 90] }
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_08_student_records.js
//
// -----------------------------------------------------------------------------
// FEATURES YOUR PROGRAM MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Add a Student
//      - Ask the user to enter the student's name and ID.
//      - Ask how many scores to enter, then collect each score one by one.
//      - Save the student object and confirm it was added.
//
//   2. Display All Students
//      - Print a formatted table showing every student's:
//          Name, ID, individual scores, and their average score.
//      - If no students have been added yet, print a message saying so.
//
//   3. Calculate Average Score for a Specific Student
//      - Ask the user to enter a student ID.
//      - Find the student and print their average score.
//      - If the ID is not found, print an error message.
//
//   4. Quit
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ================================
//      STUDENT RECORD SYSTEM MENU
//   ================================
//   1. Add student
//   2. Display all students
//   3. Calculate average score
//   4. Quit
//   Enter your choice (1-4):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Enter your choice (1-4): 1
//   Student name: Alice Mensah
//   Student ID: 20240001
//   How many scores? 3
//   Enter score 1: 78
//   Enter score 2: 85
//   Enter score 3: 90
//   Student "Alice Mensah" added successfully.
//
//   Enter your choice (1-4): 3
//   Enter student ID: 20240001
//   Alice Mensah's average score: 84.33
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Store all student records in an array of objects.
// - Average scores must be displayed to 2 decimal places (use .toFixed(2)).
// - Each feature MUST be in its own function (see scaffold below).
// - Handle invalid menu choices and missing student IDs gracefully.
//

// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================


const readlineSync = require('readline-sync');

let students = [];

// HELPER FUNCTIONS


/**
 * Calculates the average score for an array of numbers.
 * @param {number[]} scores - Array of assessment scores
 * @returns {number} Average score
 */
function calculateAverage(scores) {
  if (scores.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}

/**
 * Finds a student object by ID.
 * @param {number} id - Student ID to look for
 * @returns {object|null} Student object if found, null otherwise
 */
function findStudentById(id) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      return students[i];
    }
  }
  return null;
}

// STUDENT RECORD SYSTEM FUNCTIONS


function addStudent() {
  console.log("\n--- ADD STUDENT ---");

  // Name Input
  const name = readlineSync.question("Student name: ").trim();
  if (name.length === 0) {
    console.log("Error: Student name cannot be empty.");
    return;
  }

  const idInput = readlineSync.question("Student ID: ").trim();
  const id = parseInt(idInput, 10);
  if (isNaN(id) || id <= 0) {
    console.log("Error: Student ID must be a positive integer.");
    return;
  }

  if (findStudentById(id) !== null) {
    console.log(`Error: A student with ID ${id} already exists.`);
    return;
  }

 
  const countInput = readlineSync.question("How many scores? ").trim();
  const count = parseInt(countInput, 10);
  if (isNaN(count) || count <= 0) {
    console.log("Error: Number of scores must be a positive integer.");
    return;
  }

  const scores = [];
  for (let i = 1; i <= count; i++) {
    let scoreInput = readlineSync.question(`Enter score ${i}: `).trim();
    let score = parseFloat(scoreInput);

    while (isNaN(score) || score < 0 || score > 100) {
      console.log("Invalid score. Enter a number between 0 and 100.");
      scoreInput = readlineSync.question(`Enter score ${i}: `).trim();
      score = parseFloat(scoreInput);
    }

    scores.push(score);
  }

  const student = {
    name: name,
    id: id,
    scores: scores
  };

  students.push(student);
  console.log(`Student "${name}" added successfully.`);
}

function displayAllStudents() {
  console.log("\n--- ALL STUDENT RECORDS ---");

  if (students.length === 0) {
    console.log("No student records found.");
    return;
  }

  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    const avg = calculateAverage(student.scores);
    
    console.log(`\nID:       ${student.id}`);
    console.log(`Name:     ${student.name}`);
    console.log(`Scores:   [${student.scores.join(', ')}]`);
    console.log(`Average:  ${avg.toFixed(2)}`);
    console.log("-".repeat(30));
  }
}

function calculateSpecificAverage() {
  console.log("\n--- CALCULATE AVERAGE SCORE ---");

  if (students.length === 0) {
    console.log("No student records available.");
    return;
  }

  const idInput = readlineSync.question("Enter student ID: ").trim();
  const id = parseInt(idInput, 10);

  if (isNaN(id)) {
    console.log("Error: Invalid ID format.");
    return;
  }

  const student = findStudentById(id);

  if (student === null) {
    console.log(`Error: Student with ID ${id} not found.`);
  } else {
    const avg = calculateAverage(student.scores);
    console.log(`${student.name}'s average score: ${avg.toFixed(2)}`);
  }
}

function displayMenu() {
  console.log("\n================================");
  console.log("   STUDENT RECORD SYSTEM MENU   ");
  console.log("================================");
  console.log("1. Add student");
  console.log("2. Display all students");
  console.log("3. Calculate average score");
  console.log("4. Quit");
}


// MAIN PROGRAM EXECUTION


function main() {
  let running = true;

  while (running) {
    displayMenu();
    const choice = readlineSync.question("Enter your choice (1-4): ").trim();

    switch (choice) {
      case '1':
        addStudent();
        break;
      case '2':
        displayAllStudents();
        break;
      case '3':
        calculateSpecificAverage();
        break;
      case '4':
        console.log("\nGoodbye!");
        running = false;
        break;
      default:
        console.log("Invalid choice. Please enter a number between 1 and 4.");
    }
  }
}

main();