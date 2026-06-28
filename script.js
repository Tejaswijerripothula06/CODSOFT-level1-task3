const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
let currentValue = "";
let previousValue = null;
let currentOperator = null;
let waitingForSecondValue = false;

function updateDisplay(value) {
  display.textContent = value || "0";
}

function calculateResult() {
  if (previousValue === null || currentOperator === null || currentValue === "") {
    return currentValue || previousValue || "0";
  }

  const a = Number(previousValue);
  const b = Number(currentValue);
  let result;

  if (currentOperator === "+") {
    result = a + b;
  } else if (currentOperator === "-") {
    result = a - b;
  } else if (currentOperator === "*") {
    result = a * b;
  } else if (currentOperator === "/") {
    result = b === 0 ? "Error" : a / b;
  }

  result = typeof result === "number" ? Number(result.toFixed(10)) : result;
  return String(result);
}

function handleNumber(value) {
  if (waitingForSecondValue) {
    currentValue = "";
    waitingForSecondValue = false;
  }

  if (value === "." && currentValue.includes(".")) {
    return;
  }

  currentValue = currentValue === "0" ? value : currentValue + value;
  updateDisplay(currentValue);
}

function handleOperator(operator) {
  if (currentValue === "" && previousValue !== null) {
    currentOperator = operator;
    return;
  }

  if (previousValue === null) {
    previousValue = currentValue === "" ? "0" : currentValue;
  } else if (currentOperator !== null) {
    previousValue = calculateResult();
  }

  currentOperator = operator;
  waitingForSecondValue = true;
  updateDisplay(previousValue);
}

function handleEquals() {
  if (currentOperator === null || currentValue === "") {
    return;
  }

  currentValue = calculateResult();
  updateDisplay(currentValue);
  previousValue = null;
  currentOperator = null;
  waitingForSecondValue = false;
}

function handleClear() {
  currentValue = "";
  previousValue = null;
  currentOperator = null;
  waitingForSecondValue = false;
  updateDisplay("0");
}

function handleDelete() {
  if (currentValue === "" || waitingForSecondValue) {
    return;
  }
  currentValue = currentValue.slice(0, -1);
  updateDisplay(currentValue);
}

function handlePercent() {
  if (currentValue === "") {
    return;
  }
  currentValue = String(Number(currentValue) / 100);
  updateDisplay(currentValue);
}

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value !== undefined) {
      handleNumber(value);
      return;
    }

    if (action === "clear") {
      handleClear();
    } else if (action === "delete") {
      handleDelete();
    } else if (action === "percent") {
      handlePercent();
    } else if (action === "equals") {
      handleEquals();
    } else if (["+", "-", "*", "/"].includes(action)) {
      handleOperator(action);
    }
  });
});

updateDisplay("0");
