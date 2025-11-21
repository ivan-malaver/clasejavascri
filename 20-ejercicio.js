// CLASE PADRE (BASE) - Define propiedades y métodos comunes a todos los vehículos
class Vehiculo {
    // Constructor de la clase base - se ejecuta al crear una nueva instancia
    constructor(marca, modelo, año) {
        // Propiedades comunes a todos los vehículos
        this.marca = marca;     // Marca del vehículo
        this.modelo = modelo;   // Modelo del vehículo
        this.año = año;         // Año de fabricación
        this.encendido = false; // Estado del vehículo (apagado por defecto)
    }
    
    // Método para encender el vehículo
    encender() {
        this.encendido = true; // Cambia el estado a encendido
        return `${this.marca} ${this.modelo} encendido`; // Mensaje de confirmación
    }
    
    // Método para apagar el vehículo
    apagar() {
        this.encendido = false; // Cambia el estado a apagado
        return `${this.marca} ${this.modelo} apagado`; // Mensaje de confirmación
    }
    
    // Método para obtener información general del vehículo
    obtenerInfo() {
        return `${this.marca} ${this.modelo} (${this.año})`; // Info formateada
    }
}

// CLASE HIJA - Coche hereda de Vehiculo (especialización)
class Coche extends Vehiculo {
    // Constructor de la clase Coche
    constructor(marca, modelo, año, puertas) {
        // Llama al constructor de la clase padre (Vehiculo)
        // para inicializar las propiedades comunes
        super(marca, modelo, año);
        // Propiedad específica de los coches (número de puertas)
        this.puertas = puertas;
    }
    
    // Método específico de los coches (no existe en la clase padre)
    abrirMaletero() {
        return "Maletero abierto"; // Acción específica de coches
    }
}

// CLASE HIJA - Moto hereda de Vehiculo (especialización)
class Moto extends Vehiculo {
    // Constructor de la clase Moto
    constructor(marca, modelo, año, cilindrada) {
        // Llama al constructor de la clase padre (Vehiculo)
        // para inicializar las propiedades comunes
        super(marca, modelo, año);
        // Propiedad específica de las motos (cilindrada)
        this.cilindrada = cilindrada;
    }
    
    // Método específico de las motos (no existe en la clase padre)
    hacerCaballito() {
        return "¡Caballito!"; // Acción específica de motos
    }
}

// DEMOSTRACIÓN DE USO - Creación de instancias

// Crear un coche (instancia de la clase Coche)
const miCoche = new Coche("Toyota", "Corolla", 2023, 4);
// Crear una moto (instancia de la clase Moto)
const miMoto = new Moto("Yamaha", "MT-07", 2022, "700cc");

// Uso de métodos heredados y específicos del COCHE
console.log(miCoche.encender());        // "Toyota Corolla encendido" (método heredado)
console.log(miCoche.abrirMaletero());   // "Maletero abierto" (método específico)
console.log(miCoche.obtenerInfo());     // "Toyota Corolla (2023)" (método heredado)

// Uso de métodos heredados y específicos de la MOTO
console.log(miMoto.encender());         // "Yamaha MT-07 encendido" (método heredado)
console.log(miMoto.hacerCaballito());   // "¡Caballito!" (método específico)

// EJEMPLOS ADICIONALES para demostrar más funcionalidades:
console.log(miCoche.apagar());          // "Toyota Corolla apagado" (método heredado)
console.log(miMoto.apagar());           // "Yamaha MT-07 apagado" (método heredado)

// Acceso a propiedades
console.log(miCoche.puertas);           // 4 (propiedad específica de Coche)
console.log(miMoto.cilindrada);         // "700cc" (propiedad específica de Moto)
console.log(miCoche.marca);             // "Toyota" (propiedad heredada)
console.log(miMoto.modelo);             // "MT-07" (propiedad heredada)