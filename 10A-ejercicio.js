let nombres = ["Ana", "Carlos", "María", "Pedro", "Laura"];

// Recorrer con for clásico
for (let i = 0; i < nombres.length; i++) {
    console.log(nombres[i]);
}


let estudiantes = ["Juan Pérez", "Ana García", "Luis Rodríguez", "Marta Sánchez"];

estudiantes.forEach(estudiante => {
    console.log(estudiante);
});



let frutas = ["Manzana", "Banana", "Naranja", "Uva", "Mango"];

for (let fruta of frutas) {
    console.log(`Fruta: ${fruta}`);
}