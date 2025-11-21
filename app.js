// Importar por defecto
import multiplicar from './matematicas.js';

// Importar named exports
import { PI, sumar, Calculadora, config } from './matematicas.js';

// Importar todo como objeto
import * as mat from './matematicas.js';

console.log("PI:", PI);
console.log("Suma:", sumar(10, 5));
console.log("Multiplicación default:", multiplicar(4, 3));

const calc = new Calculadora();
console.log("Multiplicación clase:", calc.multiplicar(2, 6));

console.log("Configuración:", config.app);

// Usando el objeto completo
console.log("Resta desde objeto:", mat.restar(20, 8));