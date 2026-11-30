const { ventas, ventasDiarias } = require("./datos.js")

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0
    for (const venta of ventas) {
        total += valorVenta(venta)
    }
    return total
}

function unidadesVendidas(ventas) {
    let cantidadUnidades = 0
    for (const venta of ventas) {
        cantidadUnidades += venta.cantidad
    }
    return cantidadUnidades
}

function ventaMayor(ventas) {
    let ventaMayor = ventas[0]
    for (const venta of ventas) {
        if (valorVenta(ventaMayor) < valorVenta(venta)) {
            ventaMayor = venta
        }
    }
    return ventaMayor

}

function ticketPromedio(ventas) {
    const total = totalVendido(ventas)

    let ventasValida = 0
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            ventasValida += 1
        }
    }
    if (ventasValida === 0) {
        return 0
    }
    const division = total / ventasValida
    return division
}

function normalizarCiudad(texto) {
    let ciudad = String(texto)
        .trim()
        .toLocaleLowerCase()

    return ciudad
}

function ventasPorCiudad(ventas, ciudad) {
    let totalVendido = 0
    const ciudadEstarandizada = normalizarCiudad(ciudad)
    for (const venta of ventas) {
        if (normalizarCiudad(venta.ciudad) === ciudadEstarandizada) {
            totalVendido += valorVenta(venta)
        }
    }
    return totalVendido
}

function totalPorCiudad(ventas) {
    let totalCiudades = {}
    let ciudades = []
    for (const venta of ventas) {
        let ciudad = normalizarCiudad(venta.ciudad)
        if (!ciudad) continue

        if (!ciudades.includes(ciudad)) {
            ciudades.push(ciudad)
            totalCiudades[ciudad] = 0
        }
        totalCiudades[ciudad] += valorVenta(venta)
    }
    return totalCiudades

}

function unidadesPorProducto(ventas) {
    let unidadesProducto = {}
    let productos = []
    for (const venta of ventas) {
        let producto = venta.producto
        if (!producto) continue

        if (!productos.includes(producto)) {
            productos.push(producto)
            unidadesProducto[producto] = 0

        }
        unidadesProducto[producto] += venta.cantidad
    }
    return unidadesProducto
}


function topProductosPorValor(ventas, k) {
    let totalProductos = {}
    for (const venta of ventas) {
        let producto = venta.producto
        if (!Object.hasOwn(totalProductos, producto)) {
            totalProductos[producto] = 0
        }
        totalProductos[producto] += valorVenta(venta)
    }
    let productosParesClaveValor = Object.entries(totalProductos) //Aca estan los productos convertidos en un arreglo de pares clave-valor
    let productosOrdenadosMayorMenor = [...productosParesClaveValor] // Aca copie el arreglo para que se tenga evidecnia de como se tenia sin ordenar y despues de ordenar 
    productosOrdenadosMayorMenor = productosOrdenadosMayorMenor.sort((a, b) => {
        return b[1] - a[1]  // Aca estan ordenados de mayor a menor y con ayuda del object.entries ahora se puede acceder a cada producto mediante de la posicion y asi poder ordenar
    })

    return productosOrdenadosMayorMenor.slice(0, k)
}

function ventasDelDia(ventas, fecha) {
    const fechaDia = fecha
    let ventasDia = ventas.filter((venta) => {
        if (venta.fecha === fechaDia) {
            return venta
        }
    })
    const unidadesVendidas = ventasDia.reduce((acumulador, venta) => {
        acumulador += venta.cantidad
        return acumulador
    }, 0)

    const Promedio = ticketPromedio(ventasDia)

    ventasDia = ventasDia.reduce((acumulador, venta) => {
        acumulador += valorVenta(venta)
        return acumulador
    }, 0)



    return {
        ventasDia,
        unidadesVendidas,
        Promedio
    }
}

// Version instrumentada de las funciones (totalVendido, ventaMayor, totalPorCiudad)

const contadorTotalVendido = {
    operaciones: 0
}
function totalVendidoInstrumentada(ventas, contador) {
    let total = 0
    for (const venta of ventas) {
        total += valorVenta(venta)
        contador.operaciones += 1
    }
    return total
}
//console.log("\nTotal vendido con la funcion totalVendido: ",totalVendidoInstrumentada(ventas,contadorTotalVendido))
//console.log("Total contador de la funcion  totalVendido: ", contadorTotalVendido)

const contadorVentaMayor = {
    operaciones: 0
}

function ventaMayorInstrumentada(ventas, contador) {
    let ventaMayor = ventas[0]
    for (const venta of ventas) {
        contador.operaciones += 1
        contador.operaciones += 1
        if (valorVenta(ventaMayor) < valorVenta(venta)) {
            ventaMayor = venta
        }
    }
    return ventaMayor

}
//console.log("\nVenta mayor: ", ventaMayorInstrumentada(ventas, contadorVentaMayor))
//console.log("Contador venta mayor", contadorVentaMayor)


const contadorTotalPorCiudad = {
    operaciones: 0
}

function totalPorCiudadEstandarizada(ventas, contador) {
    let totalCiudades = {}
    let ciudades = []
    for (const venta of ventas) {
        contador.operaciones += 1
        let ciudad = normalizarCiudad(venta.ciudad)
        contador.operaciones += 1
        if (!ciudad) continue

        contador.operaciones += 1
        if (!ciudades.includes(ciudad)) {
            ciudades.push(ciudad)
            totalCiudades[ciudad] = 0
        }

        totalCiudades[ciudad] += valorVenta(venta)
    }
    return totalCiudades

}
//console.log("\nTotal por ciudad: ",totalPorCiudadEstandarizada(ventas,contadorTotalPorCiudad))
//console.log("Contador total por ciudad: ", contadorTotalPorCiudad)

function primeraVenta(ventas, contador) {
    contador.operaciones += 1
    let venta1 = valorVenta(ventas[0])
    return venta1
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente && !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes
}

function clientesRecurrentesSet(ventas) {
    const recurrentes = new Set()
    const vistos = new Set()
    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente)
        }
        vistos.add(venta.cliente)
    }
    const clientesOrdenados = [...recurrentes]
    return clientesOrdenados

}

function comprasPorCliente(ventas) {
    const compras = new Map()
    const recurrentes = []
    for (const venta of ventas) {
        if (compras.has(venta.cliente)) {
            const compraAnterior = compras.get(venta.cliente)
            compras.set(venta.cliente, compraAnterior + 1)
        } else {
            compras.set(venta.cliente, 1)
        }
    }

    for (const [cliente, compra] of compras) {
        if (compra > 1) {
            recurrentes.push(cliente)
        }
    }
    return recurrentes
}


function totalCiudadCadena(ventas, ciudad) {
    let ciudadNormalizada = normalizarCiudad(ciudad)
    let ventasCiudadesNormalizadas = ventas.map((venta) => {
        let ciudadNormalizada = normalizarCiudad(venta.ciudad)
        return {
            ...venta,
            ciudad: ciudadNormalizada
        }
    })
    let ventasCiudad = ventasCiudadesNormalizadas.filter((venta) => {
        return venta.ciudad === ciudadNormalizada
    })

    ventasCiudad = ventasCiudad.map((venta) => {
        return valorVenta(venta)
    })

    ventasCiudad = ventasCiudad.reduce((acumulador, valorVenta) => {
        acumulador += valorVenta
        return acumulador
    }, 0)
    return ventasCiudad
}


function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadNormalizada = normalizarCiudad(ciudad)
    let acumulador = 0
    for (const venta of ventas) {
        let ciudad = normalizarCiudad(venta.ciudad)
        if (ciudadNormalizada === ciudad) {
            acumulador += valorVenta(venta)
        }

    }


    return acumulador
}

//Versiones de funciones (totalVendido, unidadesVendidas, ventadPorCiudad) pero con metodos
function totalVendidoM(ventas) {
    let total = ventas.map((venta) => {
        return valorVenta(venta)
    })

    total = total.reduce((acumulador, valor) => {
        acumulador += valor
        return acumulador
    }, 0)
    return total
}


function unidadesVendidasM(ventas) {
    let unidadesVendidas = ventas.reduce((acumulador, venta) => {
        acumulador += venta.cantidad
        return acumulador
    }, 0)
    return unidadesVendidas
}

function ventasPorCiudadM(ventas, ciudad) {
    let ciudadEstandarizada = normalizarCiudad(ciudad)
    let ventasCiudad = ventas.filter((venta) => {
        return ciudadEstandarizada === normalizarCiudad(venta.ciudad)
    })
    ventasCiudad = ventasCiudad.reduce((acumulador, venta) => {
        acumulador += valorVenta(venta)
        return acumulador
    }, 0)
    return ventasCiudad
}

// Demostracion que los dos errores del agente no estan en mi funcion, para  ver la prueba se descomenta los dos console.log y se verifica que dan los mismos resultados
// console.log(ventasPorCiudadM(ventas, " bogotá"))
// console.log(ventasPorCiudadM(ventas, "Bogotá"))

function productoEstrellaPorCiudad(ventas) {
    const productosCiudad = {}

    for (const venta of ventas) {
        const ciudad = normalizarCiudad(venta.ciudad)
        const producto = venta.producto

        if (!Object.hasOwn(productosCiudad, ciudad)) {
            productosCiudad[ciudad] = new Map()
        }

        const conteoCiudad = productosCiudad[ciudad]

        if (conteoCiudad.has(producto)) {
            const apariciones = conteoCiudad.get(producto)
            conteoCiudad.set(producto, apariciones + 1)
        } else {
            conteoCiudad.set(producto, 1)
        }
    }

    const ganadores = {}

    for (const [ciudad, conteoCiudad] of Object.entries(productosCiudad)) {
        let productoGanador = null
        let mayorConteo = 0

        for (const [producto, apariciones] of conteoCiudad) {
            if (apariciones > mayorConteo) {
                productoGanador = producto
                mayorConteo = apariciones
            }
        }

        ganadores[ciudad] = productoGanador
    }

    return ganadores
}

function primerClienteUnico(ventas) {
    const comprasPorCliente = new Map()

    for (const venta of ventas) {
        const cliente = venta.cliente

        if (comprasPorCliente.has(cliente)) {
            const comprasAnteriores = comprasPorCliente.get(cliente)
            comprasPorCliente.set(cliente, comprasAnteriores + 1)
        } else {
            comprasPorCliente.set(cliente, 1)
        }
    }

    for (const venta of ventas) {
        const cliente = venta.cliente

        if (comprasPorCliente.get(cliente) === 1) {
            return cliente
        }
    }

    return null
}

// Funciones de catalogo
const { productos } = require("./catalogo.js")

function comboRegalo(catalogo, valor) {
    const valorBuscado = valor

    for (let producto1 = 0; producto1 < catalogo.length; producto1++) {
        for (let producto2 = producto1 + 1; producto2 < catalogo.length; producto2++) {
            if (catalogo[producto1].precio + catalogo[producto2].precio === valorBuscado) {
                return [catalogo[producto1], catalogo[producto2]]

            }
        }
    }
    return null
}

function comboRegaloMap(catalogo, valor) {
    const valorBuscado = valor
    const productosValorEncontrado = new Map()

    for (const producto of catalogo) {
        const complemento = valorBuscado - producto.precio

        if (productosValorEncontrado.has(complemento)) {
            let complementoProducto = productosValorEncontrado.get(complemento)
            return [complementoProducto, producto]
        }

        productosValorEncontrado.set(producto.precio, producto)

    }
    return null
}

function mejorSemanaBruta(dias, k) {
    if (!Number.isInteger(k) || k < 1 || k > dias.length) {
        return null
    }

    let totalMaximo = 0
    let diaInicio = 0

    for (let inicio = 0; inicio <= dias.length - k; inicio++) {
        let totalBloque = 0

        for (let indice = inicio; indice < inicio + k; indice++) {
            totalBloque += dias[indice]
        }

        if (totalBloque > totalMaximo) {
            totalMaximo = totalBloque
            diaInicio = inicio + 1
        }
    }

    return { totalMaximo, diaInicio }
}

function mejorSemana(dias, k) {
    if (!Number.isInteger(k) || k < 1 || k > dias.length) {
        return null
    }

    let totalVentana = 0

    for (let indice = 0; indice < k; indice++) {
        totalVentana += dias[indice]
    }

    let totalMaximo = totalVentana
    let diaInicio = 1

    for (let entra = k; entra < dias.length; entra++) {
        const sale = entra - k
        totalVentana = totalVentana - dias[sale] + dias[entra]

        if (totalVentana > totalMaximo) {
            totalMaximo = totalVentana
            diaInicio = sale + 2
        }
    }

    return { totalMaximo, diaInicio }
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a.precio - b.precio)
    let izquierda = 0
    let derecha = ordenados.length - 1
    let mejorPar = null
    let mejorSuma = -Infinity

    while (izquierda < derecha) {
        const producto1 = ordenados[izquierda]
        const producto2 = ordenados[derecha]
        const suma = producto1.precio + producto2.precio

        if (suma > presupuesto) {
            derecha -= 1
        } else {
            if (suma > mejorSuma) {
                mejorSuma = suma
                mejorPar = [producto1, producto2]
            }

            if (suma === presupuesto) {
                return mejorPar
            }

            izquierda += 1
        }
    }

    return mejorPar
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    normalizarCiudad,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoInstrumentada,
    ventaMayorInstrumentada,
    totalPorCiudadEstandarizada,
    primeraVenta,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    comboRegalo,
    comboRegaloMap,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
};