let firstNumber = "";
let secondNumber = "";
let operator = "";
let displayText=document.getElementById("display");
displayText.value=0;
    function appendNumber(num) {
        if (operator == "") {
            firstNumber += num;
            displayText.value = firstNumber;
        } else {
            secondNumber += num;
            displayText.value = secondNumber;
        }
    }

    function setOperator(op) {
        if (firstNumber == "") return;
        operator = op;
        displayText.value=operator
    };
displayText.value=firstNumber ; displayText.value=operator ;displayText.value=secondNumber;
    function calculate() {
        let result = 0;
        let a = Number(firstNumber);
        let b = Number(secondNumber);

        switch (operator) {
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "*":
                result = a * b;
                break;
            case "/":
                result = b !== 0 ? a / b : "Error";
                break;
            default:
                return;
        }

        displayText.value = result;
        firstNumber = result.toString();
        secondNumber = "";
        operator = "";
    }

    function clearAll() {
        firstNumber = "";
        secondNumber = "";
        operator = "";
        displayText.value =0;
    }