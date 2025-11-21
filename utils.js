function formatearNombre(nombre) {
    return nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
}

function calcularEdadPromedio(usuarios) {
    if (usuarios.length === 0) return 0;
    const total = usuarios.reduce((sum, user) => sum + user.edad, 0);
    return total / usuarios.length;
}

module.exports = {
    formatearNombre,
    calcularEdadPromedio
};