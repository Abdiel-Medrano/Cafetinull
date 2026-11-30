
/* CANTIDAD DE REBANADAS */

let cantidad = 1;
const btnMenos = document.getElementById("menos");
const btnMas = document.getElementById("mas");
const cantidadTexto = document.getElementById("cantidad");
const resumenRebanadas = document.getElementById("rebanadas");
const precioTotal = document.getElementById("precio_total");

// Calcular precio y actualizar cantidad
function actualizarPedido() {
    cantidadTexto.textContent = cantidad;

    // Actualizar el resumen de cantidad
    if (cantidad === 1) {
        resumenRebanadas.textContent = "1 rebanada de pastel";
    } else {
        resumenRebanadas.textContent =
            cantidad + " rebanadas de pastel";
    }

    // Precio por rebanada o pastel completo
    let total;

    if (cantidad === 8) {
        total = 200;
    } else {
        total = cantidad * 30;
    }

    precioTotal.textContent = total;
}

// Boton para disminuir
btnMenos.addEventListener("click", function() {
    if (cantidad > 1) {
        cantidad--;
        actualizarPedido();
    }
});

// Boton para aumentar
btnMas.addEventListener("click", function() {
    if (cantidad < 8) {
        cantidad++;
        actualizarPedido();
    }
});


/* SABOR DEL PASTEL */

const resumenSabor = document.getElementById("resumen");

const sabores = {
    "zanahoria": "Pastel de zanahoria",
    "chocolate": "Pastel de chocolate",
    "vainilla": "Pastel de vainilla",
    "red_velvet": "Pastel de Red velvet",
    "q_zarzamora": "Pastel de queso con zarzamora"
};

function actualizarSabor() {
    const saborSeleccionado = document.querySelector(
        'input[name="sabor"]:checked'
    );

    if (saborSeleccionado) {
        resumenSabor.textContent =
            "Sabor: " + sabores[saborSeleccionado.value];
    }
}

// Detectar cambios de sabor
const opcionesSabor = document.querySelectorAll(
    'input[name="sabor"]'
);

opcionesSabor.forEach(function(opcion) {
    opcion.addEventListener("change", actualizarSabor);
});


/* METODO DE ENTREGA */

const btnSucursal = document.getElementById("btn-sucursal");
const btnDomicilio = document.getElementById("btn-domicilio");
const seleccion = document.getElementById("seleccion");

btnSucursal.addEventListener("click", function() {
    seleccion.textContent = "Recoger en tienda";

    btnSucursal.classList.add("activo");
    btnDomicilio.classList.remove("activo");
});

btnDomicilio.addEventListener("click", function() {
    seleccion.textContent = "Envío a domicilio";

    btnDomicilio.classList.add("activo");
    btnSucursal.classList.remove("activo");
});


/* BOTON COMPRAR */

const btnComprar = document.getElementById("hacer_compra");
const mensajeCompra = document.getElementById("mensaje-compra");

btnComprar.addEventListener("click", function() {
    mensajeCompra.textContent = "¡Gracias por tu compra!";
    mensajeCompra.className = "mensaje-exito";
});

actualizarPedido();
actualizarSabor();
