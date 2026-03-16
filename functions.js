// a. Function Declaration
function greetUser(name) {
  document.getElementById("output").textContent = "Hello, " + name + "!";
}

// b. Function Expression (Definition using variable)
const multiply = function(a, b) {
  return a * b;
};

// c. Arrow Function
const square = (n) => {
  return n * n;
};

// Connect other functions to buttons
function showMultiplication() {
  const result = multiply(4, 5);
  document.getElementById("output").textContent = "4 x 5 = " + result;
}

function showSquare() {
  const result = square(6);
  document.getElementById("output").textContent = "Square of 6 is " + result;
}
