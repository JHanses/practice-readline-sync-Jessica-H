
const input = require('readline-sync');

// 1. Prompt for the user's name
let name = input.question("What is your name? ");
console.log(`Hello, ${name}! Welcome to the quiz on Values, Data Types, and Operations.\n`);

// 2. Ask 5 questions
let q1 = input.question("Q1: What is the data type of 'Hello World'? ");
let q2 = input.question("Q2: What is the result of 5 + '5'? ");
let q3 = input.question("Q3: What keyword do you use to declare a variable in JavaScript? ");
let q4 = Number(input.question("Q4: What is 7 * 3? (Please enter a number) "));
let q5 = input.question("Q5: Is JavaScript dynamically typed or statically typed? ");

// 3. Print answers back to the user
console.log("\nThanks for your answers! Here’s what you entered:");
console.log(`1. Data type of 'Hello World': ${q1}`);
console.log(`2. Result of 5 + '5': ${q2}`);
console.log(`3. Variable declaration keyword: ${q3}`);
console.log(`4. 7 * 3 = ${q4}`);
console.log(`5. JavaScript typing system: ${q5}`);
