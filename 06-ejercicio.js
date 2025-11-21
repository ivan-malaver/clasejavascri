// Ejemplo básico del operador ternario
let edad = 20;
let esMayorEdad = edad >= 18 ? "Sí es mayor" : "No es mayor";
console.log(esMayorEdad); // "Sí es mayor"

// Verificar si un usuario está logueado
let estaLogueado = true;
let mensaje = estaLogueado ? "Bienvenido de nuevo" : "Por favor inicia sesión";
console.log(mensaje); // "Bienvenido de nuevo"

// Determinar descuento según edad
let edadUsuario = 65;
let descuento = edadUsuario >= 65 ? 0.20 : 0;
console.log(`Descuento: ${descuento * 100}%`); // "Descuento: 20%"

// Función con operador ternario
function obtenerTipoMembresia(puntos) {
    return puntos >= 1000 ? "Premium" : puntos >= 500 ? "Gold" : "Standard";
}

console.log(obtenerTipoMembresia(1200)); // "Premium"
console.log(obtenerTipoMembresia(600));  // "Gold"
console.log(obtenerTipoMembresia(200));  // "Standard"

// Ejemplo de validación (sin JSX)
function saludoUsuario(usuario) {
    return usuario ? `Hola, ${usuario.nombre}` : "Por favor inicia sesión";
}

// Probando la función
console.log(saludoUsuario({ nombre: "Juan" })); // "Hola, Juan"
console.log(saludoUsuario(null)); // "Por favor inicia sesión"

// Más ejemplos prácticos:

// 1. Validar email
let email = "usuario@ejemplo.com";
let mensajeError = !email ? "Email es requerido" 
    : !email.includes('@') ? "Email debe contener @" 
    : "Email válido";
console.log(mensajeError);

// 2. Control de stock
let stock = 5;
let estado = stock > 0 ? "Disponible" : "Agotado";
console.log(estado);

// 3. Determinar si un número es par o impar
let numero = 7;
let parImpar = numero % 2 === 0 ? "Par" : "Impar";
console.log(parImpar);

// 4. Calcular precio con IVA
let precio = 100;
let conIva = precio > 50 ? precio * 1.19 : precio * 1.10;
console.log(`Precio con IVA: $${conIva}`);