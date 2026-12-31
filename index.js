//Question 1 Declare a variable name using let and assign it your name. Declare a constant PI and assign it the value 3.14159. Try reassigning PI and observe what happens. Explain your observation in a comment

// Question 1

let name = "Jawad Ahmed";

const PI = 3.14159;

// PI = 3.14;   
// //  This will give an error

// Explanation:
// We cannot change the value of a constant variable.
// If we try to reassign PI, JavaScript will show an error
// because const variables cannot be reassigned.

///////////////////////////////////////////////////////////////////////////////

// Question 2 Create three variables using var, let, and const. Write comments explaining the difference in their scope and reassignability.

// Question 2

var x = 10;
let y = 20;
const z = 30;

// var:
// - Function scoped
// - Can be reassigned and redeclared

// let:
// - Block scoped
// - Can be reassigned but cannot be redeclared in same scope

// const:
// - Block scoped
// - Cannot be reassigned or redeclared

///////////////////////////////////////////////////////////////////////
// Question 3 What will be the output of the following code and why?JavaScript let a = 10;
// let b = a;
// b = 20;
// console.log(a);

// Question 3

let a = 10;
let b = a;

b = 20;

console.log(a);
console.log(b); 

// Explanation:
// 'a' and 'b' are separate variables.
// When we assign b = a, it copies the value (not reference).
// So changing b does not affect a.

////////////////////////////////////////////////////////////////
// Question 4 Write a function expression square that takes a number and returns its square.

// Question 4

const square = function(num) {
    return num * num;
};

console.log(square(4));

//////////////////////////////////////////////////////////////////////////

// Question 5 Write an arrow function isEven that takes a number and returns true if it's even, false otherwise.

// Question 5

const isEven = (num) => {
    if (num % 2 === 0) {
        return true;
    } else {
        return false;
    }
};

console.log(isEven(6)); 
console.log(isEven(7)); 


/////////////////////////////////////////////////////////////////////////
// Question 6 Write a function createGreeting that takes a name and a greeting (default value "Hello") and returns the combined greeting string. Use default parameters.

// Question 6

function createGreeting(name, greeting = "Hello") {
    return greeting + " " + name;
}

console.log(createGreeting("Jawad"));       
console.log(createGreeting("Shayn Ahmed", "Hi"));