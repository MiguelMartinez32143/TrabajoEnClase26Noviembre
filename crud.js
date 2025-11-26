// Base de datos temporal en memoria
let items = [
    { id: 1, nombre: "Item 1" },
    { id: 2, nombre: "Item 2" }
]

// CREATE
function crearItem(nombre) {
    const nuevo = {
        id: items.length + 1,
        nombre
    }
    items.push(nuevo)
    return nuevo
}

// READ
function obtenerItems() {
    return items
}

// READ (uno por ID)
function obtenerItemPorId(id) {
    return items.find(i => i.id == id)
}

// UPDATE
function actualizarItem(id, nombre) {
    const index = items.findIndex(i => i.id == id)
    if (index === -1) return null

    items[index].nombre = nombre
    return items[index]
}

// DELETE
function eliminarItem(id) {
    const existe = items.some(i => i.id == id)
    items = items.filter(i => i.id != id)
    return existe
}

// Exportamos las funciones para usarlas en server.js
module.exports = {
    crearItem,
    obtenerItems,
    obtenerItemPorId,
    actualizarItem,
    eliminarItem
}