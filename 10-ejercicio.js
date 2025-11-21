let frutas = ["manzana", "banana", "naranja"];

// Agregar elemento
frutas.push("uva");
console.log("Frutas después de push:", frutas);

// Remover último elemento
frutas.pop();
console.log("Frutas después de pop:", frutas);

// Recorrer array
console.log("Recorriendo frutas:");
frutas.forEach((fruta, index) => {
    console.log(index + 1 + ". " + fruta);
});
