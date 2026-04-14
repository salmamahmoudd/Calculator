const prevDisplay = document.getElementById("prev");
const currentDisplay = document.getElementById("current");

let current = "";
let previous = "";
let operator = "";

function callEqual(p, o) {
  const a = parseFloat(p);
  const b = parseFloat(current);
  if (isNaN(a) || isNaN(b)) return;

  let result = 0;
  if (o === "+") result = a + b;
  else if (o === "-") result = a - b;
  else if (o === "×") result = a * b;
  else if (o === "÷") result = b !== 0 ? a / b : "Error";

  current = result.toString(); 
  currentDisplay.textContent = current;
  prevDisplay.textContent = `${p} ${o} ${b} =`;

  previous = "";
}

document.querySelectorAll("button").forEach(btn => {
  btn.onclick = () => {
    const val = btn.textContent;

    if (!isNaN(val) || val === ".") {
      current += val;
      currentDisplay.textContent = current;
      return;
    }

    if (["+", "-", "×", "÷"].includes(val)) {
      if (previous && current) {
        callEqual(previous, operator);
      }
      previous = current;
      current = "";
      operator = val;

      prevDisplay.textContent = `${previous} ${operator}`;
      return;
    }

    if (val === "=") {
      if (!previous || !current) return;
      callEqual(previous, operator);
      operator = "";
      return;
    }

    if (val === "C") {
      current = previous = operator = "";
      currentDisplay.textContent = "0";
      prevDisplay.textContent = "";
      return;
    }

    if (val === "DEL") {
      current = current.slice(0, -1);
      currentDisplay.textContent = current || "0";
    }
  };
});