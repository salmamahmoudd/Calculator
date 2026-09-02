/* =========================================================
   PREMIUM CALCULATOR 2026
   ========================================================= */

const previousDisplay = document.getElementById("prev");
const currentDisplay = document.getElementById("current");

const buttons = document.querySelectorAll(".buttons button");

let current = "";
let expression = "";

let justCalculated = false;

/* =========================================================
   UPDATE DISPLAY
   ========================================================= */

function updateDisplay() {
  currentDisplay.textContent = current || "0";
}

/* =========================================================
   CLEAR
   ========================================================= */

function clearCalculator() {
  current = "";
  expression = "";

  justCalculated = false;

  previousDisplay.textContent = "";

  updateDisplay();
}

/* =========================================================
   DELETE
   ========================================================= */

function deleteLast() {
  if (justCalculated) {
    clearCalculator();
    return;
  }

  current = current.slice(0, -1);

  updateDisplay();
}

/* =========================================================
   DECIMAL
   ========================================================= */

function addDecimal() {
  const lastNumber = current.split(/[+\-×÷()]/).pop();

  if (lastNumber.includes(".")) {
    return;
  }

  if (current === "" || /[+\-×÷(]$/.test(current)) {
    current += "0.";
  } else {
    current += ".";
  }

  updateDisplay();
}

/* =========================================================
   NUMBER
   ========================================================= */

function addNumber(number) {
  if (justCalculated) {
    current = "";

    expression = "";

    previousDisplay.textContent = "";

    justCalculated = false;
  }

  current += number;

  updateDisplay();
}

/* =========================================================
   OPERATOR
   ========================================================= */

function addOperator(operator) {
  if (current === "") {
    if (operator === "-") {
      current = "-";
      updateDisplay();
    }

    return;
  }

  if (/[+\-×÷]$/.test(current)) {
    current = current.slice(0, -1) + operator;
  } else {
    current += operator;
  }

  justCalculated = false;

  updateDisplay();
}

/* =========================================================
   BRACKETS
   ========================================================= */

function addBracket(bracket) {
  if (justCalculated) {
    current = "";

    previousDisplay.textContent = "";

    justCalculated = false;
  }

  if (bracket === "(") {
    if (current !== "" && /[\d)]$/.test(current)) {
      current += "×";
    }

    current += "(";
  } else {
    const open = (current.match(/\(/g) || []).length;

    const close = (current.match(/\)/g) || []).length;

    if (open > close) {
      if (current !== "" && !/[+\-×÷(]$/.test(current)) {
        current += ")";
      }
    }
  }

  updateDisplay();
}

/* =========================================================
   CALCULATE
   ========================================================= */

function calculate() {
  if (!current) {
    return;
  }

  let expressionToCalculate = current;

  /* Automatically close missing brackets */

  const open = (expressionToCalculate.match(/\(/g) || []).length;

  const close = (expressionToCalculate.match(/\)/g) || []).length;

  if (open > close) {
    expressionToCalculate += ")".repeat(open - close);
  }

  /* Convert calculator symbols */

  expressionToCalculate = expressionToCalculate
    .replace(/×/g, "*")
    .replace(/÷/g, "/");

  /* Validate expression */

  if (!/^[0-9+\-*/().\s]+$/.test(expressionToCalculate)) {
    showError();

    return;
  }

  try {
    const result = Function(
      `"use strict"; return (${expressionToCalculate})`,
    )();

    if (typeof result !== "number" || !Number.isFinite(result)) {
      showError();

      return;
    }

    const formattedResult = Number.isInteger(result)
      ? result.toString()
      : Number(result.toFixed(10)).toString();

    previousDisplay.textContent = `${current} =`;

    current = formattedResult;

    justCalculated = true;

    updateDisplay();
  } catch {
    showError();
  }
}

/* =========================================================
   ERROR
   ========================================================= */

function showError() {
  previousDisplay.textContent = current;

  current = "Error";

  currentDisplay.textContent = "Error";

  justCalculated = true;
}

/* =========================================================
   BUTTON EVENTS
   ========================================================= */

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.dataset.value;

    /* Numbers */

    if (/^\d$/.test(value)) {
      addNumber(value);

      return;
    }

    /* Decimal */

    if (value === ".") {
      addDecimal();

      return;
    }

    /* Operators */

    if (["+", "-", "×", "÷"].includes(value)) {
      addOperator(value);

      return;
    }

    /* Brackets */

    if (value === "(" || value === ")") {
      addBracket(value);

      return;
    }

    /* Clear */

    if (value === "C") {
      clearCalculator();

      return;
    }

    /* Delete */

    if (value === "DEL") {
      deleteLast();

      return;
    }

    /* Equal */

    if (value === "=") {
      calculate();
    }
  });
});

/* =========================================================
   KEYBOARD SUPPORT
   ========================================================= */

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^\d$/.test(key)) {
    addNumber(key);

    return;
  }

  if (key === ".") {
    addDecimal();

    return;
  }

  if (key === "+") {
    addOperator("+");

    return;
  }

  if (key === "-") {
    addOperator("-");

    return;
  }

  if (key === "*") {
    addOperator("×");

    return;
  }

  if (key === "/") {
    event.preventDefault();

    addOperator("÷");

    return;
  }

  if (key === "(" || key === ")") {
    addBracket(key);

    return;
  }

  if (key === "Enter" || key === "=") {
    calculate();

    return;
  }

  if (key === "Backspace") {
    deleteLast();

    return;
  }

  if (key === "Escape" || key.toLowerCase() === "c") {
    clearCalculator();
  }
});
