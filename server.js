const http = require('http')
const url = require('url')

const {
    crearItem,
    obtenerItems,
    obtenerItemPorId,
    actualizarItem,
    eliminarItem
} = require('./crud')

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true)
    const path = parsedUrl.pathname
    const query = parsedUrl.query

    res.setHeader('Content-Type', 'application/json')

    // 1) GET /1  -> listar todos
    if (path === "/1") {
        return res.end(JSON.stringify(obtenerItems()))
    }

    // 2) GET /2/:id  -> obtener uno
    if (path.startsWith("/2/")) {
        const id = path.split("/")[2]
        const item = obtenerItemPorId(id)

        if (!item) {
            res.statusCode = 404
            return res.end(JSON.stringify({ mensaje: "No encontrado" }))
        }

        return res.end(JSON.stringify(item))
    }

    // 3) GET /3?nombre=algo  -> crear
    if (path === "/3") {
        const nombre = query.nombre || "Item 3"
        const nuevo = crearItem(nombre)
        res.statusCode = 201
        return res.end(JSON.stringify(nuevo))
    }

    // 4) GET /4/:id?nombre=algo  -> actualizar
    if (path.startsWith("/4/")) {
        const id = path.split("/")[2]
        const nombre = query.nombre

        if (!nombre) {
            res.statusCode = 400
            return res.end(JSON.stringify({ mensaje: "Falta nombre" }))
        }

        const actualizado = actualizarItem(id, nombre)

        if (!actualizado) {
            res.statusCode = 404
            return res.end(JSON.stringify({ mensaje: "No existe" }))
        }

        return res.end(JSON.stringify(actualizado))
    }

    // 5) GET /5/:id  -> eliminar
    if (path.startsWith("/5/")) {
        const id = path.split("/")[2]
        const eliminado = eliminarItem(id)

        if (!eliminado) {
            res.statusCode = 404
            return res.end(JSON.stringify({ mensaje: "No existe" }))
        }

        return res.end(JSON.stringify({ mensaje: "Eliminado" }))
    }

    // Ruta no válida
    res.statusCode = 404
    res.end(JSON.stringify({ mensaje: "Ruta no válida" }))
})

server.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000")
})