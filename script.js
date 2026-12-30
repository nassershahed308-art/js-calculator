const display = document.getElementById("display");

let current = "0";
let firstNum = null;
let op = null;
let waitingSecond = false;

function updateDisplay() {
  display.value = current;
}

function clearCalc() {
  current = "0";
  firstNum = null;
  op = null;
  waitingSecond = false;
  updateDisplay();
}

function addNum(num) {
  if (current === "Error") {
    current = "0";
  }

  if (waitingSecond) {
    current = num === "." ? "0." : num;
    waitingSecond = false;
    updateDisplay();
    return;
  }

  if (num === "." && current.includes(".")) {
    return;
  }

  if (current === "0" && num !== ".") {
    current = num;
  } else {
    current += num;
  }

  updateDisplay();
}

function setOp(nextOp) {
  if (current === "Error") return;

  if (firstNum !== null && op !== null && !waitingSecond) {
    calculate();
    if (current === "Error") return;
  }

  firstNum = parseFloat(current);
  op = nextOp;
  waitingSecond = true;
}

function calculate() {
  if (firstNum === null || op === null || current === "Error") return;

  const secondNum = parseFloat(current);
  let result = 0;

  if (op === "+") {
    result = firstNum + secondNum;
  } else if (op === "-") {
    result = firstNum - secondNum;
  } else if (op === "*") {
    result = firstNum * secondNum;
  } else if (op === "/") {
    if (secondNum === 0) {
      current = "Error";
      firstNum = null;
      op = null;
      waitingSecond = true;
      updateDisplay();
      return;
    }
    result = firstNum / secondNum;
  }

  current = String(Number(result.toFixed(10)));
  firstNum = null;
  op = null;
  waitingSecond = true;
  updateDisplay();
}

function percentCalc() {
  if (current === "Error") return;

  const val = parseFloat(current);
  if (firstNum !== null && op !== null) {
    current = String(Number(((firstNum * val) / 100).toFixed(10)));
  } else {
    current = String(Number((val / 100).toFixed(10)));
  }
  updateDisplay();
}

function deleteLast() {
  if (current === "Error" || waitingSecond) {
    clearCalc();
    return;
  }

  if (current.length > 1) {
    current = current.slice(0, -1);
  } else {
    current = "0";
  }
  updateDisplay();
}

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    addNum(key);
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    setOp(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Escape") {
    clearCalc();
  } else if (key === "Backspace") {
    event.preventDefault();
    deleteLast();
  } else if (key === "%") {
    percentCalc();
  }
});

updateDisplay();
