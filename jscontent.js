module.exports.ac1 = `

// Import the readline module and create an interface for reading input/output from the console
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

const title = "Shopping Cart Experience"

/**
 * Function that repeatedly asks the user for shopping items
 */
function AskItem() {
  readline.question('Hi [customer name]! What would you like to add to your cart? (type "checkout" to finish): ', input => {
    if (input.toLowerCase() === '???') {
      console.log("Thank you for shopping with us, [customer name]. Checkout complete!");
      console.log("You have [item count] items in your cart.");
      readline.close();
      return;
    }

    console.log("Added: item to your cart.");
    console.log("Total items in cart: [item count]");


    AskItem();
  });
}

/**
 * Function to ask for the customer's name before starting shopping
 */
function AskCustomerName() {
  console.log("WELCOME TO " + title);
  readline.question('Hello, what is your name? (type "exit" to exit): ', input => {
    if (input.toLowerCase() === 'exit') {
      console.log("Thank you for visiting. Goodbye!");
      readline.close();
      return;
    }

    AskItem();
  });
}

// Start the program by asking for the customer's name
AskCustomerName();
`

module.exports.ac2 = `
// Import the readline module and create an interface for user input/output
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to ask the user if they passed or failed a course
function AskCourseStatus() {
  readline.question('Hi [student name], did you pass or fail [course name]? (type "pass" or "fail")', input => {
    // Check if the user failed the course
    if (input.toLowerCase() === 'fail') {

      //what happens when it fails?

    // Check if the user passed the course
    } else if (input.toLowerCase() === 'pass') {
      
      //what happens when it passes?
    // Handle invalid input
    } else {
      console.log('Invalid input. Please type "pass" or "fail".');
      return AskCourseStatus();
    }
    // Display the total number of failing courses
    console.log("Total failing courses: " + failCount);

    // Uncomment to handle maximum number of failing courses
    // if (failCount >= maxFails) {
    //   console.log("You have reached the maximum number of failing courses.");
    //   console.log(studentName + ", you reported " + failCount + " failing courses.");
    //   readline.close();
    //   return;
    // }

    // Ask for the next course name
    AskCourseName();
  });
}

// Function to ask the user for the course name
function AskCourseName(){
  readline.question('Hi [student name], what is the name of the course you want to add? (type "exit" to exit):', input => {
    // If the user wants to exit, close the readline interface
    if (input.toLowerCase() === 'exit') {
      console.log("Goodbye!");
      readline.close();
      return;
    }

    // Additional logic for handling course name can be added here

  });
}

// Function to ask the user for their name
function AskStudentName() {
  readline.question('What is your name? (type "exit" to exit): ', input => {
    // If the user wants to exit, close the readline interface
    if (input.toLowerCase() === 'exit') {
      console.log("Goodbye!");
      readline.close();
      return;
    }

    // Proceed to ask for the course name
    AskCourseName();
  });
}

// Start the program by asking for the student's name
AskStudentName();
`

module.exports.ac3 = `
`