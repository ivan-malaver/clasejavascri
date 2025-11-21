const frutas = ["manzana", "banana", 
"naranja"];
console.log(frutas[0]); // "manzana"
console.log(frutas.length); // 3
frutas.push("uva");
console.log(frutas); // ["manzana", "banana", "naranja", "uva"]
frutas.pop();
console.log(frutas); // ["manzana", "banana", "naranja"]    
frutas.forEach((fruta, indice) => {
    console.log(indice + ": " + fruta);
});
frutas.splice(1, 1);
console.log(frutas); // ["manzana", "naranja"]
const frutasMayusculas = frutas.map(fruta => fruta.toUpperCase());
console.log(frutasMayusculas); // ["MANZANA", "NARANJA"]
const frutasFiltradas = frutas.filter(fruta => fruta.startsWith("m"));
console.log(frutasFiltradas); // ["manzana"]
