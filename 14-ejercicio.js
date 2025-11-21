class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    
    saludar() {
        return `Hola, soy ${this.nombre} y tengo ${this.edad} años`;
    }
}

class Estudiante extends Persona {
    constructor(nombre, edad, carrera) {
        super(nombre, edad); // Llamar al constructor del padre
        this.carrera = carrera;
    }
    
    // Sobrescribir método
    saludar() {
        return `${super.saludar()} y estudio ${this.carrera}`;
    }
    
    // Nuevo método
    estudiar() {
        return `${this.nombre} está estudiando ${this.carrera}`;
    }
}

const estudiante1 = new Estudiante("Carlos", 20, "Ingeniería");
console.log(estudiante1.saludar()); // "Hola, soy Carlos y tengo 20 años y estudio Ingeniería"
console.log(estudiante1.estudiar()); // "Carlos está estudiando Ingeniería"