const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".numpad");

const OPERATORS = "+-*/";
const symbols = {
    plus: "+",
    minus: "-",
    multiply: "*",
    divide: "/",
};

// True right after "=" shows a result, so the next digit starts a new number
let showingResult = false;

function handleAction(id) {
    if (display.value === "Error") display.value = "";

    const startFresh = showingResult;
    showingResult = false;

    if (id === "allClear") display.value = "";
    else if (id === "delete") display.value = display.value.slice(0, -1);
    else if (id === "equal") showResult();
    else if (id === "percent") addPercent();
    else if (id in symbols) addOperation(symbols[id]);
    else {
        // A digit or the decimal point
        if (startFresh) display.value = "";
        if (id === "numDecimal") addDecimal();
        else addDigit(id.slice(3));
    }

    display.scrollLeft = display.scrollWidth;
}

buttons.forEach((button) => {
    button.addEventListener("click", () => handleAction(button.id));
});

function addDigit(digit) {
    // "10%5" is not valid: an operator must come after a percent
    if (display.value.endsWith("%")) return;
    display.value += digit;
}

function addOperation(op) {
    const value = display.value;
    if (value === "" || value === "-") {
        if (op === "-") display.value = "-";
        return;
    }

    const last = value.slice(-1);
    if (OPERATORS.includes(last)) {
        // Allow a negative number after × or ÷, e.g. 5 × -3
        if (op === "-" && (last === "*" || last === "/")) {
            display.value += "-";
            return;
        }
        // Otherwise replace the trailing operator(s) with the new one
        display.value = value.replace(/[+\-*/]+$/, "") + op;
    } else {
        display.value += op;
    }
}

function addDecimal() {
    if (display.value.endsWith("%")) return;

    const current = display.value.split(/[+\-*/]/).pop();
    if (current.includes(".")) return;

    display.value += current === "" ? "0." : ".";
}

function addPercent() {
    // Only straight after a number, and only once per number
    if (/[\d.]$/.test(display.value)) display.value += "%";
}

function calculate(exp) {
    const num = "(\\d+\\.?\\d*|\\.\\d+)";
    const valid = new RegExp(`^-?${num}%?([+\\-*/]-?${num}%?)*$`);
    if (!valid.test(exp)) return null;

    // 1. Split into numbers (with their sign and % flag) and operators
    const tokens = exp.match(/\d+\.?\d*|\.\d+|[+\-*/%]/g);
    const items = [];
    const ops = [];
    let expectNumber = true;
    let sign = 1;

    for (const token of tokens) {
        if (expectNumber && token === "-") {
            sign = -1;
        } else if (expectNumber) {
            items.push({ value: sign * Number(token), percent: false });
            sign = 1;
            expectNumber = false;
        } else if (token === "%") {
            items[items.length - 1].percent = true;
        } else {
            ops.push(token);
            expectNumber = true;
        }
    }

    // 2. Evaluate: × and ÷ first (inside each term), then + and −
    //    "total" holds everything already added up, "term" the current product
    let total = 0;
    let termSign = 1;
    let term = items[0].percent ? items[0].value / 100 : items[0].value;

    for (let i = 1; i < items.length; i++) {
        const op = ops[i - 1];
        const { value, percent } = items[i];

        if (op === "+" || op === "-") {
            total += termSign * term;
            termSign = op === "+" ? 1 : -1;
            // 200 + 10% means 200 + (10% of 200)
            term = percent ? (total * value) / 100 : value;
        } else {
            // 200 × 10% means 200 × 0.1
            const operand = percent ? value / 100 : value;
            term = op === "*" ? term * operand : term / operand;
        }
    }

    return total + termSign * term;
}

function showResult() {
    const result = calculate(display.value);
    if (result === null) return;

    if (Number.isFinite(result)) {
        display.value = String(Number(result.toFixed(10)));
        showingResult = true;
    } else {
        display.value = "Error";
    }
}

// ---------- Keyboard ----------

const keyMap = {
    ".": "numDecimal",
    "+": "plus",
    "-": "minus",
    "*": "multiply",
    "/": "divide",
    "%": "percent",
    Enter: "equal",
    "=": "equal",
    Backspace: "delete",
    Escape: "allClear",
    Delete: "allClear",
};

// Briefly show the on-screen button as pressed when its key is typed
const pressTimers = new Map();

function flashButton(id) {
    const button = document.getElementById(id);
    if (!button) return;

    button.classList.add("pressed");
    clearTimeout(pressTimers.get(id));
    pressTimers.set(
        id,
        setTimeout(() => button.classList.remove("pressed"), 120),
    );
}

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    // Let the logo handle Enter and Escape itself when it has focus
    const inLogo =
        event.target instanceof Element && event.target.closest(".logo");
    if (inLogo && (event.key === "Enter" || event.key === "Escape")) return;

    let actionId = null;
    if (/^[0-9]$/.test(event.key)) {
        actionId = `num${event.key}`;
    } else if (event.key in keyMap) {
        actionId = keyMap[event.key];
    }

    if (actionId) {
        event.preventDefault();
        flashButton(actionId);
        handleAction(actionId);
    }
});
