let screen = document.getElementById('screen');
let currentInput = '';

// Function to handle number clicks
function pressNum(num) {
  if (screen.innerText === '0') {
    currentInput = num;
  } else {
    currentInput += num;
  }
  screen.innerText = currentInput;
}

// Function to handle operator clicks
function pressOp(op) {
  currentInput += op;
  screen.innerText = currentInput;
}

// Function to clear screen (C button)
function clearScreen() {
  currentInput = '';
  screen.innerText = '0';
}

// Function to calculate answer (= button) using simple logic
function calculate() {
  if (currentInput === '') return;
  
  try {
    // eval() takes string math and returns result safely
    let result = eval(currentInput);
    screen.innerText = result;
    currentInput = result.toString(); // stores result for next math operation
  } catch (error) {
    screen.innerText = 'Error';
    currentInput = '';
  }
}
