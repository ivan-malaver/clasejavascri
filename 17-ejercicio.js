// Definición de la clase CuentaBancaria usando sintaxis ES6
class CuentaBancaria {
    // Constructor que se ejecuta al crear una nueva instancia
    constructor(titular, saldoInicial = 0) {
        // Asigna el titular de la cuenta (propiedad pública)
        this.titular = titular;
        
        // Asigna el saldo inicial (por convención, _ indica que debería ser tratado como privado)
        this._saldo = saldoInicial; // _ indica "privado" por convención
    }
    
    // Getter para obtener el saldo de forma controlada
    get saldo() {
        return this._saldo;
    }
    
    // Método público para depositar dinero
    depositar(cantidad) {
        // Verifica que la cantidad sea válida (mayor que 0)
        if (cantidad > 0) {
            // Suma la cantidad al saldo actual
            this._saldo += cantidad;
            
            // Retorna mensaje de confirmación con el nuevo saldo
            return `Depositado: $${cantidad}. Nuevo saldo: $${this._saldo}`;
        }
        
        // Retorna mensaje de error si la cantidad no es válida
        return "Cantidad inválida";
    }
    
    // Método público para retirar dinero
    retirar(cantidad) {
        // Verifica que la cantidad sea válida y que haya fondos suficientes
        if (cantidad > 0 && cantidad <= this._saldo) {
            // Resta la cantidad del saldo actual
            this._saldo -= cantidad;
            
            // Retorna mensaje de confirmación con el nuevo saldo
            return `Retirado: $${cantidad}. Nuevo saldo: $${this._saldo}`;
        }
        
        // Retorna mensaje de error si no hay fondos o la cantidad es inválida
        return "Fondos insuficientes o cantidad inválida";
    }
}

// Creación de una nueva instancia de CuentaBancaria
// new CuentaBancaria() llama al constructor con "Juan" y 1000 como parámetros
const miCuenta = new CuentaBancaria("Juan", 1000);

// Uso de los métodos de la clase
console.log(miCuenta.depositar(500)); // "Depositado: $500. Nuevo saldo: $1500"
console.log(miCuenta.retirar(200));   // "Retirado: $200. Nuevo saldo: $1300"
console.log(miCuenta.saldo);          // 1300 (usa el getter saldo())

// Ejemplos adicionales para demostrar el funcionamiento:
console.log(miCuenta.titular);        // "Juan" (propiedad pública)
console.log(miCuenta.depositar(-100)); // "Cantidad inválida" (validación funciona)
console.log(miCuenta.retirar(2000));  // "Fondos insuficientes o cantidad inválida"