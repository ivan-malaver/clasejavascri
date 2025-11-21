// Definición de una función constructora Animal
// Las funciones constructoras se usan para crear objetos con propiedades y métodos comunes
function Animal(nombre, sonido) {
    // 'this' se refiere al objeto que se está creando
    // Asigna el parámetro 'nombre' a la propiedad del objeto
    this.nombre = nombre;
    // Asigna el parámetro 'sonido' a la propiedad del objeto
    this.sonido = sonido;
}

// Agregar método al prototipo de Animal
// Los métodos en el prototipo son compartidos por todas las instancias, ahorrando memoria
Animal.prototype.hacerSonido = function() {
    // Retorna una cadena que combina el nombre y sonido del animal
    return `${this.nombre} dice: ${this.sonido}!`;
};

// Agregar otro método al prototipo
Animal.prototype.comer = function() {
    // Retorna una cadena indicando que el animal está comiendo
    return `${this.nombre} está comiendo`;
};

// Crear una nueva instancia de Animal usando el operador 'new'
// 'new' crea un nuevo objeto, establece el prototipo y ejecuta el constructor
const perro = new Animal("Perro", "Guau");

// Llamar al método hacerSonido() de la instancia perro
// El método se busca en el prototipo y se ejecuta en el contexto del objeto perro
console.log(perro.hacerSonido()); // "Perro dice: Guau!"

// También se pueden llamar otros métodos del prototipo
console.log(perro.comer()); // "Perro está comiendo"