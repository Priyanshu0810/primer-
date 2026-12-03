// ========================================
// TASK 1: Interactive Button
// ========================================

const colorButton = document.getElementById("colorButton");

const colors = [
    "#2563eb",
    "#dc2626",
    "#16a34a",
    "#9333ea",
    "#ea580c"
];

let colorIndex = 0;

colorButton.addEventListener("click", function () {
    colorIndex = (colorIndex + 1) % colors.length;

    colorButton.style.backgroundColor = colors[colorIndex];
});


// ========================================
// TASK 2: Dynamic Greeting
// ========================================

const greetingBox = document.getElementById("greetingBox");

const currentHour = new Date().getHours();

let greeting;

if (currentHour >= 5 && currentHour < 12) {
    greeting = "Good Morning ☀️";
} 
else if (currentHour >= 12 && currentHour < 17) {
    greeting = "Good Afternoon 🌤️";
} 
else {
    greeting = "Good Evening 🌙";
}

greetingBox.textContent = greeting;


// ========================================
// TASK 3: Addition Calculator
// ========================================

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const calculateButton = document.getElementById("calculateButton");

const result = document.getElementById("result");
const error = document.getElementById("error");

calculateButton.addEventListener("click", function () {

    const firstNumber = num1.value;
    const secondNumber = num2.value;

    // Input validation
    if (firstNumber === "" || secondNumber === "") {
        error.textContent = "Please enter both numbers.";
        result.textContent = "Result: -";
        return;
    }

    const number1 = Number(firstNumber);
    const number2 = Number(secondNumber);

    // Addition
    const sum = number1 + number2;

    // Display result
    result.textContent = `Result: ${sum}`;

    // Clear error
    error.textContent = "";
});