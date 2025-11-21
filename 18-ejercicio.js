// Definición de la clase Producto con campos privados (sintaxis ES2022+)
class Producto {
    // Declaración de campo privado (usando #)
    // Los campos privados solo son accesibles dentro de la clase
    #precio; // Campo privado
    
    // Constructor que se ejecuta al crear una nueva instancia
    constructor(nombre, precio) {
        // Propiedad pública (accesible desde fuera de la clase)
        this.nombre = nombre;
        
        // Asignación al campo privado (solo accesible dentro de la clase)
        this.#precio = precio;
    }
    
    // Método público para obtener el precio (getter tradicional)
    getPrecio() {
        // Retorna el valor del campo privado
        return this.#precio;
    }
    
    // Método público para establecer el precio (setter tradicional)
    setPrecio(nuevoPrecio) {
        // Validación: solo actualiza si el nuevo precio es positivo
        if (nuevoPrecio > 0) {
            this.#precio = nuevoPrecio;
        }
    }
    
    // Método público que devuelve información formateada del producto
    obtenerInfo() {
        // Accede tanto a la propiedad pública como al campo privado
        return `${this.nombre}: $${this.#precio}`;
    }
}

// Creación de una nueva instancia de Producto
const producto = new Producto("Laptop", 1500);

// Uso de los métodos públicos de la clase
console.log(producto.obtenerInfo()); // "Laptop: $1500"

// Acceso a propiedad pública (esto funciona)
console.log(producto.nombre);        // "Laptop"

// Acceso a método público que devuelve el precio (esto funciona)
console.log(producto.getPrecio());   // 1500

// Intento de acceso directo a campo privado (esto genera error)
// console.log(producto.#precio);    // Error: campo privado

// Modificación del precio usando el método público
producto.setPrecio(1200);
console.log(producto.obtenerInfo()); // "Laptop: $1200"

// Intento de modificación con valor inválido (no se ejecuta)
producto.setPrecio(-500);
console.log(producto.obtenerInfo()); // "Laptop: $1200" (no cambió)