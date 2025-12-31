// Calculator JavaScript
let display = document.getElementById('answer');
let currentInput = '';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

function appendNumber(number) {
    if (shouldResetDisplay) {
        display.value = '';
        shouldResetDisplay = false;
    }
    if (display.value === '0' && number !== '.') {
        display.value = number;
    } else {
        display.value += number;
    }
    currentInput = display.value;
}

function appendOperator(op) {
    if (currentInput === '') return;
    if (previousInput !== '' && operator !== null) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    if (isNaN(prev) || isNaN(current)) return;
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                display.value = 'Error: Division by zero';
                resetCalculator();
                return;
            }
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }
    display.value = result;
    currentInput = result.toString();
    previousInput = '';
    operator = null;
    shouldResetDisplay = true;
}

function clearDisplay() {
    display.value = '';
    currentInput = '';
    previousInput = '';
    operator = null;
    shouldResetDisplay = false;
}

function backspace() {
    if (shouldResetDisplay) return;
    display.value = display.value.slice(0, -1);
    currentInput = display.value;
}

function resetCalculator() {
    clearDisplay();
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
        appendOperator(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        backspace();
    }
});

// Prevent multiple operators and other validations
function validateInput() {
    // This can be expanded for more validations
}