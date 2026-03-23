import { Calculator } from './calculator.js';

const display = document.getElementById("display");
const app = new Calculator(display);
app.init();