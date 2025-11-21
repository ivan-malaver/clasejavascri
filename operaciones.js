// Variables
const PI = 3.1416;
let contador = 0;

// Funciones
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

// Clases
class Calculadora {
    multiplicar(a, b) {
        return a * b;
    }
    
    dividir(a, b) {
        if (b === 0) throw new Error("No se puede dividir por cero");
        return a / b;
    }
}

// Objeto con propiedades
const configuracion = {
    version: "1.0",
    autor: "Tu nombre",
    maxIntentos: 3
};

// Exportar individualmente
exports.PI = PI;
exports.sumar = sumar;
exports.Calculadora = Calculadora;

// Exportar por defecto (objeto completo)
module.exports = {
    PI,
    contador,
    sumar,
    restar,
    Calculadora,
    configuracion,
    // También puedes exportar funciones anónimas
    saludar: function(nombre) {
        return `Hola ${nombre}!`;
    }
};