function sumar(a,b) {
    return a+b;
}
function restar(a,b) {
    return a-b;
}
function multiplicar(a,b) {
    return a*b;
}
function division(a,b) {
    if (b === 0){
        return "Error:No se puede dividir entre cero"
    }
    return a/b;
}
//parte 2
function calculadora(num1, num2, operacion) {
if (operacion === "+") {
    return sumar(num1, num2);
}else if (operacion === "-") {
    return resta(num1, num2);
}else if (operacion === "*") {
    return multiplicacion(num1, num2);
}else if (operacion === "/") {
return division(num1, num2);
} else {
return"Operacion no valida"
}
}
//parte 3
let numero1 = parseFloat(prompt("Ingresa el primer numero:"));
let numero2 = parseFloat(prompt("Ingresa el segundo numero:"));
let operacion = prompt("Ingresa la operacion (+, -,*,/):");
let resultado =calculadora(numero1, numero2, operacion);
console.log ("El resultado es:", resultado);

function salir(){
    alert("Saliendo de la calculadora...");
    window.close();
}

<button onclick="salir()">Salir</button>