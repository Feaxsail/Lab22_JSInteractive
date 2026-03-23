export class Calculator {
    constructor(displayElement) {
        this.displayElement = displayElement;
        this.expression = "";
        this.hasError = false;
    }

    init() {
        const buttons = document.querySelectorAll("button");
        buttons.forEach(button => {
            button.addEventListener("click", () => {
                this.handleButtonClick(button.textContent);
            });
        });
    }

    handleButtonClick(value) {
        if (this.hasError && value !== "C") {
            this.clear();
        }

        switch (value) {
            case "C":
                this.clear();
                break;
            case "=":
                this.calculate();
                break;
            default:
                this.appendValue(value);
                break;
        }
    }

    appendValue(value) {
        if (this.isOperator(value) && this.isLastCharOperator()) {
            
            this.expression = this.expression.slice(0, -1) + value;
        } else if (value === "." && this.hasDuplicateDot()) {
            
            return;
        } else {
            this.expression += value;
        }
        this.updateDisplay();
    }

    calculate() {
        if (!this.isValidExpression()) {
            this.showError();
            return;
        }

        const result = this.safeEvaluate(this.expression);
        if (result !== null) {
            this.expression = String(result);
            this.updateDisplay();
        } else {
            this.showError();
        }
    }

    safeEvaluate(expr) {
        try {
         
            if (!/^[\d+\-*/.\s]+$/.test(expr)) {
                return null;
            }
            const result = eval(expr);
            if (!isFinite(result)) {
                return null;
            }
            return result;
        } catch (e) {
            return null;
        }
    }

    isValidExpression() {
        
        if (this.isOperator(this.expression.slice(-1))) {
            return false;
        }
        
        if (/([\+\-\*/])\1/.test(this.expression)) {
            return false;
        }
        return true;
    }

    clear() {
        this.expression = "";
        this.hasError = false;
        this.updateDisplay();
    }

    updateDisplay() {
        this.displayElement.value = this.expression === "" ? "0" : this.expression;
    }

    showError() {
        this.hasError = true;
        this.displayElement.value = "Ошибка";
        this.expression = "";
    }

    isOperator(char) {
        return ["+", "-", "*", "/"].includes(char);
    }

    isLastCharOperator() {
        if (this.expression.length === 0) return false;
        return this.isOperator(this.expression.slice(-1));
    }

    hasDuplicateDot() {
        
        const parts = this.expression.split(/[\+\-\*/]/);
        const lastNumber = parts[parts.length - 1];
        return lastNumber.includes(".");
    }
}