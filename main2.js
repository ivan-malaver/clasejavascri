const db = require('./database');
const utils = require('./utils');

// Mostrar usuarios
console.log("=== USUARIOS ===");
db.usuarios.forEach(user => {
    const nombreFormateado = utils.formatearNombre(user.nombre);
    console.log(`${nombreFormateado} (${user.edad} años)`);
});

// Agregar nuevo usuario
db.agregarUsuario({ nombre: "pedro", edad: 28 });

// Encontrar usuario
const usuario = db.encontrarUsuario(2);
if (usuario) {
    console.log("\nUsuario encontrado:", utils.formatearNombre(usuario.nombre));
}

// Calcular edad promedio
const promedio = utils.calcularEdadPromedio(db.usuarios);
console.log("\nEdad promedio:", promedio.toFixed(1), "años");

// Mostrar todos los usuarios actualizados
console.log("\n=== USUARIOS ACTUALIZADOS ===");
console.log(db.usuarios);