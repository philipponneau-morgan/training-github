import figlet from "figlet";
import chalk from "chalk";
import { additionner, substract, divide, multiply } from "../calculatrice.js";

function calculatrice(type_calcul, a, b) {
    // add sub ou mul
    if (type_calcul === "add") {
        return additionner(a, b);
    } else if (type_calcul === "sub") {
        return substract(a, b);
    } else if (type_calcul === "mul") {
        return multiply(a, b);
    } else if (type_calcul === "div") {
        return divide(a, b);
    };
}

const args = process.argv.slice(2);
const type = args[0];
const a = parseInt(args[1]);
const b = parseInt(args[2]);
console.log(calculatrice(type, a, b));