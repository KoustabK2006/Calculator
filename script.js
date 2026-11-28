const display = document.querySelector(".display");
const keypad = document.querySelector(".buttons");
const buttons = document.querySelector(".numpad");
const operators = "+-*/%";
const symbols = {
  plus: "+",
  minus: "-",
  multiply: "*",
  divide: "/",
  mod: "%"
};

buttons.forEach(button => function() {
  button.addEventListener("click", function() {
    const id = button.id;

    if(display.value === "Error" || id === "allClear")
      display.value = "";
    else if(id === "delete")
      display.value = display.value.slice(0, -1);
    else if(id === "equal")
      showResult();
    else if(id === "numDecimal")
      addDecimal();
    else if(id in symbols)
      addOperation(symbols[id]);
    else
      display.value += id.slice(3);

    display.scrollLeft = display.scrollWidth;
  })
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

function addDecimal() {}

function calculate(exp) {}

function showResult() {}