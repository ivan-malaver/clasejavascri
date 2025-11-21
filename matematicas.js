// Variables exportadas
export const PI = 3.1416;
export let contador = 0;

// Funciones exportadas
export function sumar(a, b) {
    return a + b;
}

export function restar(a, b) {
    return a - b;
}

// Clase exportada
export class Calculadora {
    multiplicar(a, b) {
        return a * b;
    }
}

// Export por defecto
export default function multiplicar(a, b) {
    return a * b;
}

// Objeto exportado
export const config = {
    app: "Calculadora",
    version: "2.0"
};