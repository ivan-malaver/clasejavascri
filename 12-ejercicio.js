function calculadora(operacion, a, b) {
    switch(operacion) {
        case 'suma':
            return a + b;
        case 'resta':
            return a - b;
        case 'multiplicacion':
            return a * b;
        case 'division':
            return b !== 0 ? a / b : "Error: división por cero";
        default:
            return "Operación no válida";
    }
}

// Probando la calculadora
console.log("5 + 3 =", calculadora('suma', 5, 3));
console.log("10 - 4 =", calculadora('resta', 10, 4));
console.log("6 * 7 =", calculadora('multiplicacion', 6, 7));
console.log("20 / 5 =", calculadora('division', 20, 5));