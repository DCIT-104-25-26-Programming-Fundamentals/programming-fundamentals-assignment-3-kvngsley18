// =============================================================================
// PROGRAMMING FUNDAMENTALS — Assignment 7
// =============================================================================
//
// TASK: Console-Based To-Do List Application
//
// Build a simple to-do list program that runs entirely in the console and
// allows the user to manage their tasks interactively using a menu.
//
// -----------------------------------------------------------------------------
// HOW TO RUN THIS PROGRAM
// -----------------------------------------------------------------------------
// 1. Install the input library (only once):  npm install readline-sync
// 2. Run the program:                        node assignment_07_todo_list.js
//
// -----------------------------------------------------------------------------
// FEATURES YOUR PROGRAM MUST SUPPORT
// -----------------------------------------------------------------------------
//
//   1. Add a Task
//      - Prompt the user to type a task description.
//      - Add it to the array and confirm it was added.
//
//   2. View All Tasks
//      - Display all tasks currently in the array, numbered from 1.
//      - If the array is empty, print a friendly message saying so.
//
//   3. Delete a Task
//      - Show the list of tasks with their numbers.
//      - Ask the user which task number they want to remove.
//      - Remove the task and confirm the deletion.
//      - If the task number is invalid, print an error message.
//
//   4. Quit
//      - End the program with a farewell message.
//
// -----------------------------------------------------------------------------
// HOW THE MENU SHOULD LOOK
// -----------------------------------------------------------------------------
//
//   ============================
//        TO-DO LIST MENU
//   ============================
//   1. Add task
//   2. View tasks
//   3. Delete task
//   4. Quit
//   Enter your choice (1-4):
//
// -----------------------------------------------------------------------------
// EXPECTED INTERACTION EXAMPLE
// -----------------------------------------------------------------------------
//
//   Enter your choice (1-4): 1
//   Enter task: Buy groceries
//   Task added: "Buy groceries"
//
//   Enter your choice (1-4): 2
//   Your Tasks:
//   1. Buy groceries
//   2. Study for exams
//
//   Enter your choice (1-4): 3
//   Enter task number to delete: 1
//   Task "Buy groceries" has been removed.
//
//   Enter your choice (1-4): 4
//   Goodbye!
//
// -----------------------------------------------------------------------------
// REQUIREMENTS
// -----------------------------------------------------------------------------
// - Store tasks in a JavaScript array (e.g. let tasks = []).
// - Use a loop to keep the menu running until the user chooses to quit.
// - Each feature MUST be implemented in its own function (see scaffold below).
// - Handle invalid menu choices gracefully (print an error, do not crash).
// - To remove an item from an array by index, use: tasks.splice(index, 1)
//
//
// =============================================================================
// YOUR CODE BELOW — remove the // symbols from the scaffold and fill it in
// =============================================================================

const readlineSync = require('readline-sync');

// Global tasks list
let tasks = [];

// TO-DO LIST FUNCTIONS


/**
 * FEATURE 1: Prompts the user for a task description and adds it to the list.
 */
function addTask() {
  console.log("\n--- ADD A TASK ---");
  const description = readlineSync.question("Enter task: ").trim();

  if (description.length === 0) {
    console.log("Error: Task description cannot be empty.");
    return;
  }

  tasks.push(description);
  console.log(`Task added: "${description}"`);
}

function viewTasks() {
  console.log("\n--- YOUR TASKS ---");

  if (tasks.length === 0) {
    console.log("Your to-do list is empty!");
    return;
  }

  for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
  }
}


function deleteTask() {
  console.log("\n--- DELETE A TASK ---");

  if (tasks.length === 0) {
    console.log("No tasks available to delete.");
    return;
  }

  viewTasks();
  console.log("");

  const rawInput = readlineSync.question("Enter task number to delete: ").trim();
  const taskNumber = parseInt(rawInput, 10);

  if (isNaN(taskNumber) || taskNumber < 1 || taskNumber > tasks.length) {
    console.log("Error: Invalid task number.");
    return;
  }

  const index = taskNumber - 1;
  const removedTask = tasks.splice(index, 1)[0];

  console.log(`Task "${removedTask}" has been removed.`);
}


function displayMenu() {
  console.log("\n============================");
  console.log("       TO-DO LIST MENU      ");
  console.log("============================");
  console.log("1. Add task");
  console.log("2. View tasks");
  console.log("3. Delete task");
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
        addTask();
        break;
      case '2':
        viewTasks();
        break;
      case '3':
        deleteTask();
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
