// Clase con métodos y propiedades estáticas
// No necesita instanciación para ser utilizada
class Matemáticas {
    // Propiedad estática - pertenece a la clase, no a las instancias
    // Se accede directamente como Matemáticas.PI
    static PI = 3.1415926535;
    
    // Método estático - se llama directamente sobre la clase
    // No tiene acceso a 'this' de instancia (no puede usar this.nombrePropiedad)
    static sumar(a, b) {
        return a + b; // Retorna la suma de los dos parámetros
    }
    
    // Otro método estático
    static restar(a, b) {
        return a - b; // Retorna la resta de los dos parámetros
    }
    
    // Método estático que utiliza otra propiedad estática
    static calcularAreaCirculo(radio) {
        // this.PI hace referencia a la propiedad estática PI de la clase
        // this aquí se refiere a la clase misma, no a una instancia
        return this.PI * radio * radio; // Fórmula: π * r²
    }
    
    // EJEMPLO ADICIONAL: Método estático que usa otros métodos estáticos
    static operacionCompleja(a, b, c) {
        const suma = this.sumar(a, b); // Llama a otro método estático
        return this.restar(suma, c);   // Llama a otro método estático
    }
    
    // EJEMPLO ADICIONAL: Propiedad estática con valor calculado
    static get PI_DOBLE() {
        return this.PI * 2; // Puede ser un getter estático
    }
}

// USO DE MÉTODOS Y PROPIEDADES ESTÁTICAS
// No se necesita crear una instancia (new Matemáticas())

// Acceder a propiedad estática directamente desde la clase
console.log("Valor de PI:", Matemáticas.PI); // 3.1415926535

// Llamar a métodos estáticos directamente desde la clase
console.log("Suma 5 + 3:", Matemáticas.sumar(5, 3)); // 8
console.log("Resta 10 - 4:", Matemáticas.restar(10, 4)); // 6

// Método estático que utiliza propiedad estática
console.log("Área círculo radio 5:", Matemáticas.calcularAreaCirculo(5)); // 78.5398163375

// Usar el método estático adicional
console.log("Operación compleja (5+3-2):", Matemáticas.operacionCompleja(5, 3, 2)); // 6

// Usar el getter estático
console.log("Doble de PI:", Matemáticas.PI_DOBLE); // 6.283185307

// DEMOSTRACIÓN DE QUE NO FUNCIONA CON INSTANCIAS:
const mathInstance = new Matemáticas(); // Crear instancia (generalmente no necesario)

// Esto NO funcionaría (las propiedades/métodos estáticos no están en las instancias):
// console.log(mathInstance.PI); // undefined
// console.log(mathInstance.sumar(2, 3)); // Error: no es una función

// COMPARACIÓN CON MÉTODOS NO ESTÁTICOS (para entender la diferencia):
class MatemáticasNoEstaticas {
    constructor() {
        this.PI = 3.1416; // Propiedad de instancia
    }
    
    // Método de instancia (necesita this)
    calcularArea(radio) {
        return this.PI * radio * radio;
    }
}

// Uso de clase no estática (requiere instanciación)
const mathNoStatic = new MatemáticasNoEstaticas();
console.log("Área con instancia:", mathNoStatic.calcularArea(5)); // 78.54