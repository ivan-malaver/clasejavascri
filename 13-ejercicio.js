// Definición de una clase
class Persona {
    // Constructor
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    
    // Método
    saludar() {
        return `Hola, soy ${this.nombre} y tengo ${this.edad} años`;
    }
    
    // Método estático
    static especie() {
        return "Humano";
    }
}

// Crear objeto (instancia)
const persona1 = new Persona("Ana", 25);
console.log(persona1.saludar()); // "Hola, soy Ana y tengo 25 años"
console.log(Persona.especie());  // "Humano" (método estático)