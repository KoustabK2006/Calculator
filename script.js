const display = document.querySelector(".display");
const keypad = document.querySelector(".buttons");
const buttons = document.querySelectorAll(".numpad");
const operators = "+-*/%";
const symbols = {
  plus: "+",
  minus: "-",
  multiply: "*",
  divide: "/",
  mod: "%"
};

function handleAction(id) {
  if (display.value === "Error")
    display.value = "";

  if (id === "allClear")
    display.value = "";
  else if (id === "delete")
    display.value = display.value.slice(0, -1);
  else if (id === "equal")
    showResult();
  else if (id === "numDecimal")
    addDecimal();
  else if (id in symbols)
    addOperation(symbols[id]);
  else
    display.value += id.slice(3);

  display.scrollLeft = display.scrollWidth;
}

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    handleAction(button.id);
  });
});


function addOperation(op) {
  const value = display.value;
  if(value === "" || value === "-") {
    if(op === "-") display.value = "-";
    return;
  }

  const last = value.slice(-1);
  if(operators.includes(last)) 
    display.value = value.slice(0, -1) + op;
  else
    display.value += op;
}

function addDecimal() {
  const current = display.value.split(/[+\-*/%]/).pop();

  if(current.includes("."))
    return;

  if(current === "")
    display.value += "0.";
  else
    display.value += ".";
}

function calculate(exp) {
  const num = "(\\d+\\.?\\d*|\\.\\d+)";
  const valid = new RegExp(`^-?${num}([+\\-*/%]-?${num})*$`);
  if(!valid.test(exp)) 
    return null;

  const tokens = exp.match(/\d*\.?\d+\.?|[+\-*/%]/g);
  const numbers = [];
  const ops = [];
  let expectNumber = true;
  let sign = 1;

  for (const token of tokens) {
        if (expectNumber && token === "-") {
            sign = -1;
        } else if (expectNumber) {
            let value = sign * Number(token);
            const op = ops[ops.length - 1];

            if (op === "*" || op === "/" || op === "%") {
                ops.pop();
                const left = numbers.pop();
                if (op === "*") value = left * value;
                else if (op === "/") value = left / value;
                else value = left % value;
            }

            numbers.push(value);
            sign = 1;
            expectNumber = false;
        } else {
            ops.push(token);
            expectNumber = true;
        }
    }

    let result = numbers[0];
    ops.forEach((op, i) => {
        if (op === "+") result += numbers[i + 1];
        else result -= numbers[i + 1];
    });

    return result;
}

function showResult() {
  const result = calculate(display.value);
  if(result === null)
    return;
  
  if(Number.isFinite(result)) 
    display.value = String(Number(result.toFixed(10)));
  else
    display.value = "Error";
}

const keyMap = {
  ".": "numDecimal",
  "+": "plus",
  "-": "minus",
  "*": "multiply",
  "/": "divide",
  "%": "mod",
  Enter: "equal",
  "=": "equal",
  Backspace: "delete",
  Escape: "allClear",
  Delete: "allClear"
};

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  // Let the logo handle Enter and Escape itself when it has focus
  const inLogo = event.target instanceof Element && event.target.closest(".logo");
  if (inLogo && (event.key === "Enter" || event.key === "Escape")) return;

  let actionId = null;
  if (/^[0-9]$/.test(event.key)) {
    actionId = `num${event.key}`;
  } else if (event.key in keyMap) {
    actionId = keyMap[event.key];
  }

  if (actionId) {
    event.preventDefault();
    handleAction(actionId);
  }
});