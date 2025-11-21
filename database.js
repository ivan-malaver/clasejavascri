const usuarios = [
    { id: 1, nombre: "Ana", edad: 25 },
    { id: 2, nombre: "Carlos", edad: 30 },
    { id: 3, nombre: "Maria", edad: 22 }
];

function encontrarUsuario(id) {
    return usuarios.find(user => user.id === id);
}

function agregarUsuario(usuario) {
    usuarios.push({ ...usuario, id: usuarios.length + 1 });
    return true;
}

module.exports = {
    usuarios,
    encontrarUsuario,
    agregarUsuario
};