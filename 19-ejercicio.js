// Clase base (padre) que define la interfaz común
class Forma {
    // Método que será sobrescrito por las clases hijas (polimorfismo)
    area() {
        // Retorna 0 como implementación por defecto
        return 0;
    }
}

// Clase hija que hereda de Forma (extends)
class Circulo extends Forma {
    // Constructor de la clase Circulo
    constructor(radio) {
        // Llama al constructor de la clase padre (Forma)
        super();
        // Propiedad específica de Circulo
        this.radio = radio;
    }
    
    // Sobrescribe el método area() de la clase padre (polimorfismo)
    area() {
        // Fórmula del área de un círculo: π * r²
        return Math.PI * this.radio * this.radio;
    }
}

// Otra clase hija que hereda de Forma
class Rectangulo extends Forma {
    // Constructor de la clase Rectangulo
    constructor(ancho, alto) {
        // Llama al constructor de la clase padre (Forma)
        super();
        // Propiedades específicas de Rectangulo
        this.ancho = ancho;
        this.alto = alto;
    }
    
    // Sobrescribe el método area() de la clase padre (polimorfismo)
    area() {
        // Fórmula del área de un rectángulo: ancho * alto
        return this.ancho * this.alto;
    }
}

// Demostración de polimorfismo en acción
// Crear un array que contiene diferentes tipos de formas
const formas = [
    new Circulo(5),      // Radio de 5
    new Rectangulo(4, 6), // Ancho 4, Alto 6
    new Circulo(3)       // Radio de 3
];

// Iterar sobre todas las formas y calcular sus áreas
// A pesar de que son tipos diferentes, todas responden al método area()
formas.forEach(forma => {
    // toFixed(2) formatea el número con 2 decimales
    console.log(`Área: ${forma.area().toFixed(2)}`);
});

// Resultados esperados:
// Área: 78.54  (π * 5² = 78.5398...)
// Área: 24.00  (4 * 6 = 24)
// Área: 28.27  (π * 3² = 28.2743...)