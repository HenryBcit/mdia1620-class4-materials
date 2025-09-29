# MDIA1620 Class 4

## Level 1

1. **Clone the activity repository:**
  ```bash
  git clone "https://github.com/HenryBcit/mdia1620-class4-materials.git"
  ```
2. **Run the prepare file:**
  ```bash
  node prepare.js
  ```
3. **Find `init.js`:**
  - Use `cd` and `ls` repeatedly until you reach the deepest folder.
  - Use `ls` to confirm `init.js` is present.
4. **Run the chat:**
  ```bash
  node init.js
  ```

# Activity Sample 1 Shopping Center Checkout System

This script simulates a simple shopping center checkout system using Node.js.

## Features

- Interactively prompts the user for their name.
- Allows the user to add items to their shopping cart.
- Maximum of 10 items can be added to the cart.
- User can type `checkout` at any time to finish shopping.
- Displays the total number of items in the cart at checkout.

## Purpose

The main purpose is to get comfortable with creating variables for strings and numbers to simulate a shopping cart experience

## Notes

- **Variable Naming:**  
  Use descriptive variable names such as `customerName` for the shopper's name and `itemCount` for the number of items in the cart.

- **Using Math:**  
  Increase `itemCount` each time an item is added to the cart. The number represents the total items currently in the cart.

- **Storing and Reusing Strings:**  
  Store the user's name in a variable like `customerName` after prompting. Use this variable to personalize messages throughout the shopping experience.



# Activity Sample 2 Student Course Reporting System

This script simulates a simple system for students to report their courses and whether they passed or failed using Node.js.

## Features

- Prompts the user for their student name.
- Allows the student to enter a course name.
- For each course, the student specifies if it was `pass` or `fail`.
- The student can type `exit` at any time to finish entering courses.
- Displays an alert for the student if there are too many failing courses.
- Displays the amount of `passed` courses and `failed` courses when the student finishses and `exit`

## Purpose

The main purpose is to practice using variables for strings and numbers. This one in particular has 2 string variables and 2 number variables. Depending on the answer, a different variable is incremented.

## Notes

- **Variable Naming:**  
  Use clear variable names such as `studentName` for the student's name, `passedCount` and `failedCount` for tracking course results, and `courseName` for each course entered.

- **Using Math:**  
  Increment `passedCount` or `failedCount` depending on whether the student reports a course as `pass` or `fail`.

- **Storing and Reusing Strings:**  
  Store the student's name in `studentName` after prompting, and use it to personalize summary messages at the end of the reporting process.# mdia1620-class4-materials
