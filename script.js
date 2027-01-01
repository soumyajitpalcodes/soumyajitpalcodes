const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let current = "";
let previous = "";
let operator = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        if (value === "C") {
            current = "";
            previous = "";
            operator = "";
            display.value = "";
        }

        else if (value === "DEL") {
            current = current.slice(0, -1);
            display.value = current;
        }

        else if (["+", "-", "*", "/"].includes(value)) {
            if (current === "") return;

            previous = current;
            operator = value;
            current = "";
        }

        else if (value === "=") {
            if (previous === "" || current === "") return;

            const a = Number(previous);
            const b = Number(current);
            let result;

            if (operator === "+") result = a + b;
            if (operator === "-") result = a - b;
            if (operator === "*") result = a * b;
            if (operator === "/") {
                result = b === 0 ? "Error" : a / b;
            }

            display.value = result;
            current = String(result);
            previous = "";
            operator = "";
        }

        else {
            if (value === "." && current.includes(".")) return;

            current += value;
            display.value = current;
        }

    });

});