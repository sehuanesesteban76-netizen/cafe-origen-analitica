const {ventas, ventasDiarias} = require("./datos.js")
const { productos } = require("./catalogo.js")
const {
    totalVendidoM,
    unidadesVendidasM,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalCiudadUnaPasada,
    clientesRecurrentesSet, 
    productoEstrellaPorCiudad, 
    comboRegaloMap,
    primerClienteUnico, 
    mejorSemana, 
    parMasCercano
} = require("./analitica.js")

const { generarVentas } = require("./generador.js")

// console.log("\nREPORTE DE VENTAS")

// console.log("\n1. Resumen general")
// const totalVendido = totalVendidoM(ventas)
// console.log("Total vendido: ", totalVendido.toLocaleString("es-CO"))
// console.log("Unidades vendidas", unidadesVendidasM(ventas))
// console.log("Ticket promedio", ticketPromedio(ventas))

// console.log("\n2. Ventas por ciudad")
// let pares = Object.entries(totalPorCiudad(ventas))
// pares = pares.map((par) => {
//     const ciudad = par[0]
//     const total = par[1]

//     return {
//         "Ciudad": ciudad,
//         "Total Vendido (COP)": total.toLocaleString("es-CO")
//     }
// })
// console.table(pares)

// console.log("\n3. Unidades por producto")
// console.table(unidadesPorProducto(ventas))

// console.log("\n4. Top 3 de productos por valor")
// let top3 = topProductosPorValor(ventas, 3)
// top3 = top3.map((par) => {
//     const ciudad = par[0]
//     const total = par[1]
//     return {
//         "Ciudad": ciudad,
//         "Total Vendido (COP)": total.toLocaleString("es-CO")
//     }
// })
// console.table(top3)

// console.log("\n5. Ventas por fecha")
// console.log("Dia con ventas")
// let diaConVentas = Object.entries(ventasDelDia(ventas,"2026-09-01"))
// diaConVentas = diaConVentas.map((par) => {
//     const referencia = par[0]
//     const valor = par[1]

//     return {
//         "Referencia": referencia.toLocaleString("es-CO"),
//         "Valor": valor.toLocaleString("es-CO")
//     }
// })
// console.table(diaConVentas)

// console.log("\nDía sin ventas")
// let diaSinVentas = Object.entries(ventasDelDia(ventas,"2026-09-07"))
// diaSinVentas = diaSinVentas.map((par) => {
//     const referencia = par[0]
//     const valor = par[1]

//     return {
//         "Referencia": referencia.toLocaleString("es-CO"),
//         "Valor": valor.toLocaleString("es-CO")
//     }
// })
// console.table(diaSinVentas)

function mostrarReporte(registros) {
    console.log("\nCafé Origen Analítica v1.0", "| Ventas:", registros.length)

    console.log("\n1. Resumen general")
    console.log("Total vendido (COP)", totalVendidoM(registros).toLocaleString("es-CO"))
    console.log("Unidades vendidas", unidadesVendidasM(registros))
    console.log("Ticket promedio (COP)", ticketPromedio(registros).toLocaleString("es-CO"))

    console.log("\n2. Ventas por ciudad")
    console.table(totalPorCiudad(registros))
    console.log("Total de Medellín (COP)", totalCiudadUnaPasada(registros, "Medellín"))

    console.log("\n3. Unidades por producto")
    console.table(unidadesPorProducto(registros))

    console.log("\n4. Top 3 de productos por valor")
    const top = topProductosPorValor(registros, 3)
    console.table(top.map(([producto, total]) => ({ producto, total })))

    console.log("\n5. Ventas por fecha")
    for (const fecha of ["2026-09-01", "2026-09-07"]) {
        console.log(fecha, ventasDelDia(registros, fecha))
    }

    console.log("\n6. Clientes recurrentes")
    const recurrentes = clientesRecurrentesSet(registros)
    console.log("Total:", recurrentes.length, "| Primeros 10:", recurrentes.slice(0, 10))

    console.log("\n7. Producto estrella por ciudad")
    console.table(productoEstrellaPorCiudad(registros))

    console.log("\n8. Combo de regalo sugerido (87.000 COP)")
    console.table(comboRegaloMap(productos, 87000) ?? [])

    console.log("\n9. Cliente para cupón")
    console.log(primerClienteUnico(registros) ?? "No hay cliente con una sola compra")

    console.log("\n10. Mejor semana de septiembre")
    const semana = mejorSemana(ventasDiarias, 7)
    console.log("Día inicial:", semana.diaInicio, "| Total (COP):", semana.totalMaximo * 1000)

    console.log("\n11. Par más cercano a un presupuesto de 100.000 COP")
    console.table(parMasCercano(productos, 100000) ?? [])
}

if (require.main === module) {
    const argumentos = process.argv.slice(2)

    if (argumentos.length === 0) {
        mostrarReporte(ventas)
    } else {
        const cantidad = Number(argumentos[0])

        if (argumentos.length !== 1 || !/^\d+$/.test(argumentos[0]) ||
            !Number.isSafeInteger(cantidad) || cantidad < 1) {
            console.error("Uso: node src/reporte.js [cantidad entera positiva]")
            process.exitCode = 1
        } else {
            mostrarReporte(generarVentas(cantidad))
        }
    }
}

module.exports = { mostrarReporte }