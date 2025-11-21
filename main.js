// Importar todo como un objeto
const operaciones = require('./operaciones');

console.log("PI:", operaciones.PI);
console.log("Suma:", operaciones.sumar(5, 3));
console.log("Resta:", operaciones.restar(10, 4));
console.log("Saludo:", operaciones.saludar("Ana"));

// Usar la clase
const calc = new operaciones.Calculadora();
console.log("Multiplicación:", calc.multiplicar(4, 5));
console.log("División:", calc.dividir(10, 2));

// Modificar variables (cuidado: se modifica la referencia)
operaciones.contador += 1;
console.log("Contador:", operaciones.contador);

// Acceder a la configuración
console.log("Versión:", operaciones.configuracion.version);