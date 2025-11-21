// Definición de la clase padre Animal
function Animal(nombre, sonido) {
    this.nombre = nombre;
    this.sonido = sonido;
}

// Método del prototipo de Animal
Animal.prototype.hacerSonido = function() {
    return `${this.nombre} dice: ${this.sonido}!`;
};

// Definición de la función constructora Gato que hereda de Animal
function Gato(nombre, color) {
    // Llama al constructor de la clase padre (Animal) con el contexto actual (this)
    // Esto establece las propiedades 'nombre' y 'sonido' heredadas de Animal
    Animal.call(this, nombre, "Miau");
    
    // Propiedad específica de la clase Gato (no heredada)
    this.color = color;
}

// Establece la herencia del prototipo:
// Crea un nuevo objeto que tiene como prototipo Animal.prototype
// Esto permite que Gato herede todos los métodos de Animal
Gato.prototype = Object.create(Animal.prototype);

// Corrige la propiedad 'constructor' del prototipo:
// Object.create() establece el constructor como el del objeto padre (Animal)
// Esta línea asegura que el constructor apunte correctamente a Gato
Gato.prototype.constructor = Gato;

// Añade un método específico de la clase Gato al prototipo
// Todos los objetos Gato compartirán esta función en memoria
Gato.prototype.ronronear = function() {
    // Retorna un string que incluye la propiedad nombre del objeto
    return `${this.nombre} está ronroneando`;
};

// Creación de una instancia de Gato usando el constructor
// new Gato() crea un nuevo objeto y ejecuta el constructor con los parámetros
const gato = new Gato("Whiskers", "negro");

// Llama al método heredado de Animal
// hacerSonido() accede a las propiedades nombre y sonido establecidas por Animal.call()
console.log(gato.hacerSonido()); // "Whiskers dice: Miau!"

// Llama al método específico de Gato
console.log(gato.ronronear());   // "Whiskers está ronroneando"

// También puedes acceder a las propiedades directamente
console.log(gato.nombre);        // "Whiskers"
console.log(gato.color);         // "negro"
console.log(gato.sonido);        // "Miau"