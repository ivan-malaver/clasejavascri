// Juego RPG en JavaScript para Terminal
console.log("🐉 ¡Bienvenido a Dragon Quest Terminal! 🛡️\n");

// CLASE BASE PARA PERSONAJES - Define las propiedades y métodos comunes
class Personaje {
    constructor(nombre, clase, vida, ataque, defensa) {
        this.nombre = nombre;       // Nombre del personaje
        this.clase = clase;         // Clase (Guerrero, Mago, etc.)
        this.vida = vida;           // Vida actual
        this.vidaMax = vida;        // Vida máxima (misma que la inicial)
        this.ataque = ataque;       // Poder de ataque base
        this.defensa = defensa;     // Poder de defensa base
        this.arma = null;           // Arma equipada (inicialmente ninguna)
        this.armadura = null;       // Armadura equipada (inicialmente ninguna)
        this.nivel = 1;             // Nivel inicial
        this.experiencia = 0;       // Experiencia acumulada
        this.oro = 50;              // Cantidad de oro inicial
        this.inventario = [];       // Array para almacenar items
    }

    // MÉTODO PARA ATACAR A UN ENEMIGO
    atacar(enemigo) {
        // Calcula daño base aleatorio basado en el ataque del personaje
        const dañoBase = Math.floor(Math.random() * this.ataque) + 1;
        // Añade daño adicional del arma equipada (si tiene una)
        const dañoArma = this.arma ? this.arma.ataque : 0;
        // Calcula daño total restando la defensa del enemigo (mínimo 1 de daño)
        const dañoTotal = Math.max(1, dañoBase + dañoArma - enemigo.defensa);
        
        // Aplica el daño al enemigo
        enemigo.vida -= dañoTotal;
        console.log(`🗡️  ${this.nombre} ataca a ${enemigo.nombre} causando ${dañoTotal} puntos de daño!`);
        
        // Verifica si el enemigo fue derrotado
        if (enemigo.vida <= 0) {
            console.log(`💀 ${enemigo.nombre} ha sido derrotado!`);
            return true; // Retorna true si el enemigo fue derrotado
        }
        return false; // Retorna false si el enemigo sigue vivo
    }

    // MÉTODO PARA USAR POCIÓN DE VIDA
    usarPocion() {
        // Verifica si tiene pociones en el inventario
        if (this.tienePocion()) {
            // Calcula la curación (40% de la vida máxima)
            const curacion = Math.floor(this.vidaMax * 0.4);
            // Aumenta la vida actual (sin exceder la vida máxima)
            this.vida = Math.min(this.vidaMax, this.vida + curacion);
            // Elimina una poción del inventario
            this.inventario = this.inventario.filter(item => item.tipo !== "pocion");
            console.log(`🧪 ${this.nombre} usa una poción y recupera ${curacion} puntos de vida!`);
            return true; // Retorna true si usó la poción
        }
        console.log("❌ No tienes pociones en tu inventario.");
        return false; // Retorna false si no tenía pociones
    }

    // MÉTODO PARA VERIFICAR SI TIENE POCIONES
    tienePocion() {
        // Busca en el inventario si hay algún item de tipo "pocion"
        return this.inventario.some(item => item.tipo === "pocion");
    }

    // MÉTODO PARA SUBIR DE NIVEL
    subirNivel() {
        this.nivel++;           // Aumenta el nivel
        this.vidaMax += 10;     // Aumenta la vida máxima
        this.vida = this.vidaMax; // Restaura toda la vida
        this.ataque += 3;       // Aumenta el ataque
        this.defensa += 2;      // Aumenta la defensa
        console.log(`🎉 ¡${this.nombre} ha subido al nivel ${this.nivel}!`);
        console.log(`❤️  Vida máxima: ${this.vidaMax}`);
        console.log(`⚔️  Ataque: ${this.ataque}`);
        console.log(`🛡️  Defensa: ${this.defensa}`);
    }

    // MÉTODO PARA GANAR EXPERIENCIA
    ganarExperiencia(cantidad) {
        this.experiencia += cantidad; // Añade experiencia
        console.log(`🌟 ${this.nombre} gana ${cantidad} puntos de experiencia.`);
        
        // Verifica si sube de nivel (25 puntos por nivel actual)
        if (this.experiencia >= this.nivel * 25) {
            this.experiencia = 0; // Reinicia la experiencia
            this.subirNivel();    // Sube de nivel
        }
    }

    // MÉTODO PARA COMPRAR ITEMS
    comprar(item) {
        // Verifica si tiene suficiente oro
        if (this.oro >= item.precio) {
            this.oro -= item.precio; // Resta el precio del oro
            this.inventario.push(item); // Añade el item al inventario
            console.log(`🛒 Has comprado ${item.nombre} por ${item.precio} monedas de oro.`);
            return true; // Retorna true si compró exitosamente
        } else {
            console.log("❌ No tienes suficiente oro.");
            return false; // Retorna false si no tenía suficiente oro
        }
    }

    // MÉTODO PARA EQUIPAR ITEMS
    equipar(item) {
        if (item.tipo === "arma") {
            // Si ya tenía un arma, la devuelve al inventario
            if (this.arma) this.inventario.push(this.arma);
            this.arma = item; // Equipa la nueva arma
            console.log(`⚔️  ${this.nombre} equipa ${item.nombre}.`);
        } else if (item.tipo === "armadura") {
            // Si ya tenía armadura, la devuelve al inventario
            if (this.armadura) this.inventario.push(this.armadura);
            this.armadura = item; // Equipa la nueva armadura
            console.log(`🛡️  ${this.nombre} equipa ${item.nombre}.`);
        }
        // Remover el item del inventario (ya está equipado)
        this.inventario = this.inventario.filter(i => i !== item);
    }

    // MÉTODO PARA MOSTRAR ESTADO DEL PERSONAJE
    estado() {
        console.log(`\n=== ESTADO DE ${this.nombre.toUpperCase()} ===`);
        console.log(`Clase: ${this.clase}  Nivel: ${this.nivel}`);
        console.log(`Vida: ${this.vida}/${this.vidaMax}`);
        console.log(`Ataque: ${this.ataque}  Defensa: ${this.defensa}`);
        console.log(`Experiencia: ${this.experiencia}/${this.nivel * 25}`);
        console.log(`Oro: ${this.oro}`);
        console.log(`Arma: ${this.arma ? this.arma.nombre : "Ninguna"}`);
        console.log(`Armadura: ${this.armadura ? this.armadura.nombre : "Ninguna"}`);
        
        // Mostrar inventario si tiene items
        if (this.inventario.length > 0) {
            console.log("\nInventario:");
            this.inventario.forEach((item, index) => {
                console.log(`${index + 1}. ${item.nombre} (${item.tipo})`);
            });
        } else {
            console.log("\nInventario vacío.");
        }
    }
}

// OBJETOS DEL JUEGO - Definición de items disponibles

// Array de armas disponibles
const armas = [
    { nombre: "Espada de Hierro", tipo: "arma", ataque: 5, precio: 30 },
    { nombre: "Hacha de Batalla", tipo: "arma", ataque: 7, precio: 45 },
    { nombre: "Arco Largo", tipo: "arma", ataque: 6, precio: 40 },
    { nombre: "Báculo Mágico", tipo: "arma", ataque: 8, precio: 50 },
    { nombre: "Daga Afilada", tipo: "arma", ataque: 4, precio: 25 }
];

// Array de armaduras disponibles
const armaduras = [
    { nombre: "Armadura de Cuero", tipo: "armadura", defensa: 3, precio: 35 },
    { nombre: "Cota de Mallas", tipo: "armadura", defensa: 5, precio: 50 },
    { nombre: "Armadura de Placas", tipo: "armadura", defensa: 7, precio: 70 },
    { nombre: "Túnica Mágica", tipo: "armadura", defensa: 4, precio: 40 },
    { nombre: "Ropa de Aventurero", tipo: "armadura", defensa: 2, precio: 20 }
];

// Array de consumibles disponibles
const consumibles = [
    { nombre: "Poción de Vida", tipo: "pocion", precio: 15 }
];

// PERSONAJES JUGABLES - Creación de personajes disponibles
const personajes = [
    new Personaje("Aragorn", "Guerrero", 100, 12, 8),
    new Personaje("Gandalf", "Mago", 80, 15, 5),
    new Personaje("Legolas", "Arquero", 85, 14, 6),
    new Personaje("Gimli", "Enano", 95, 13, 9),
    new Personaje("Eowyn", "Paladín", 90, 11, 7)
];

// CLASE PARA ENEMIGOS
class Enemigo {
    constructor(nombre, vida, ataque, defensa, experiencia, oro) {
        this.nombre = nombre;       // Nombre del enemigo
        this.vida = vida;           // Vida del enemigo
        this.ataque = ataque;       // Ataque del enemigo
        this.defensa = defensa;     // Defensa del enemigo
        this.experiencia = experiencia; // Experiencia que otorga al ser derrotado
        this.oro = oro;             // Oro que otorga al ser derrotado
    }
}

// ENEMIGOS DISPONIBLES - Creación de enemigos con diferentes características
const enemigos = [
    new Enemigo("Goblin", 30, 8, 3, 15, 10),
    new Enemigo("Orco", 45, 10, 5, 25, 15),
    new Enemigo("Troll", 60, 12, 7, 35, 20),
    new Enemigo("Dragón", 100, 15, 10, 50, 30),
    new Enemigo("Liche", 70, 14, 6, 40, 25)
];

// SISTEMA DE COMBATE - Función que maneja el combate entre jugador y enemigo
function combate(jugador, enemigo) {
    console.log(`\n⚔️  ¡COMBATE CONTRA ${enemigo.nombre.toUpperCase()}! ⚔️`);
    console.log(`${jugador.nombre} (Vida: ${jugador.vida}) vs ${enemigo.nombre} (Vida: ${enemigo.vida})`);
    
    // Bucle de combate que continúa hasta que alguien sea derrotado
    while (jugador.vida > 0 && enemigo.vida > 0) {
        // TURNO DEL JUGADOR - IA simple (70% de probabilidad de atacar, 30% de usar poción)
        const opcion = Math.random() > 0.3 ? "atacar" : "usarPocion";
        
        if (opcion === "atacar") {
            // Jugador ataca - si derrota al enemigo, termina el combate
            if (jugador.atacar(enemigo)) {
                jugador.ganarExperiencia(enemigo.experiencia); // Otorga experiencia
                jugador.oro += enemigo.oro; // Otorga oro
                console.log(`💰 Obtienes ${enemigo.oro} monedas de oro.`);
                return true; // Retorna true por victoria
            }
        } else if (opcion === "usarPocion") {
            jugador.usarPocion(); // Intenta usar poción
        }
        
        // TURNO DEL ENEMIGO (solo si sigue vivo)
        if (enemigo.vida > 0) {
            // Calcula daño del enemigo (aleatorio, mínimo 1)
            const dañoEnemigo = Math.max(1, Math.floor(Math.random() * enemigo.ataque) + 1 - jugador.defensa);
            jugador.vida -= dañoEnemigo; // Aplica daño al jugador
            console.log(`🗡️  ${enemigo.nombre} ataca a ${jugador.nombre} causando ${dañoEnemigo} puntos de daño!`);
            
            // Verifica si el jugador fue derrotado
            if (jugador.vida <= 0) {
                console.log(`💀 ${jugador.nombre} ha sido derrotado...`);
                return false; // Retorna false por derrota
            }
        }
    }
}

// FUNCIÓN DE LA TIENDA - Permite al jugador comprar items
function visitarTienda(jugador) {
    console.log("\n🏪 ¡Bienvenido a la Tienda!");
    console.log(`Tienes ${jugador.oro} monedas de oro.`);
    
    // Mostrar armas disponibles
    console.log("\n⚔️  ARMAS:");
    armas.forEach((arma, index) => {
        console.log(`${index + 1}. ${arma.nombre} (Ataque: +${arma.ataque}) - ${arma.precio} oro`);
    });
    
    // Mostrar armaduras disponibles
    console.log("\n🛡️  ARMADURAS:");
    armaduras.forEach((armadura, index) => {
        console.log(`${index + 5}. ${armadura.nombre} (Defensa: +${armadura.defensa}) - ${armadura.precio} oro`);
    });
    
    // Mostrar consumibles disponibles
    console.log("\n🧪 CONSUMIBLES:");
    console.log(`9. Poción de Vida - ${consumibles[0].precio} oro`);
    
    console.log("\n0. Salir de la tienda");
    
    // Simulación de compra (en un juego real sería input del usuario)
    const compraSimulada = Math.floor(Math.random() * 9);
    
    if (compraSimulada === 0) {
        console.log("Has salido de la tienda.");
        return;
    }
    
    // Selecciona el item según la opción simulada
    let item;
    if (compraSimulada <= 4) {
        item = armas[compraSimulada - 1]; // Armas (opciones 1-4)
    } else if (compraSimulada <= 8) {
        item = armaduras[compraSimulada - 5]; // Armaduras (opciones 5-8)
    } else {
        item = consumibles[0]; // Pociones (opción 9)
    }
    
    // Intenta comprar el item
    if (jugador.comprar(item)) {
        // Si es arma o armadura, la equipa automáticamente
        if (item.tipo === "arma" || item.tipo === "armadura") {
            jugador.equipar(item);
        }
    }
}

// FUNCIÓN PRINCIPAL DEL JUEGO - Orquesta toda la experiencia
function jugar() {
    // Mostrar personajes disponibles
    console.log("=== PERSONAJES DISPONIBLES ===");
    personajes.forEach((personaje, index) => {
        console.log(`${index + 1}. ${personaje.nombre} (${personaje.clase}) - Vida: ${personaje.vida} Ataque: ${personaje.ataque} Defensa: ${personaje.defensa}`);
    });
    
    // Selección aleatoria de personaje (en juego real sería input del usuario)
    const personajeElegido = personajes[Math.floor(Math.random() * personajes.length)];
    console.log(`\n🎮 Has elegido a: ${personajeElegido.nombre} (${personajeElegido.clase})`);
    
    // Inicio de la aventura
    console.log("\n🌄 Tu aventura comienza...");
    
    // BUCLE PRINCIPAL DEL JUEGO - 5 aventuras/combates
    for (let i = 0; i < 5; i++) {
        console.log(`\n=== AVENTURA ${i + 1} ===`);
        
        // Encuentra un enemigo aleatorio
        const enemigo = enemigos[Math.floor(Math.random() * enemigos.length)];
        console.log(`🚷 Te encuentras con un ${enemigo.nombre}!`);
        
        // Inicia combate
        const victoria = combate(personajeElegido, enemigo);
        
        // Si pierde, termina el juego
        if (!victoria) {
            console.log("💀 Game Over...");
            break;
        }
        
        // Recompensa aleatoria (50% de probabilidad de encontrar poción)
        if (Math.random() > 0.5) {
            console.log("✨ Encuentras una poción de vida en los restos del enemigo.");
            personajeElegido.inventario.push(consumibles[0]);
        }
        
        // Visitar tienda cada dos aventuras
        if (i % 2 === 1 && personajeElegido.vida > 0) {
            visitarTienda(personajeElegido);
        }
        
        // Mostrar estado actual del personaje
        personajeElegido.estado();
    }
    
    // MENSAJES FINALES
    if (personajeElegido.vida > 0) {
        console.log("\n🎉 ¡Felicidades! Has completado tu aventura.");
        console.log(`🏆 ${personajeElegido.nombre} es ahora un héroe legendario!`);
    }
    
    // Mostrar estadísticas finales
    console.log("\n=== ESTADÍSTICAS FINALES ===");
    personajeElegido.estado();
}

// INICIAR EL JUEGO
jugar();