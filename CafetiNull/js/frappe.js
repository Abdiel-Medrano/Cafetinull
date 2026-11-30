function calcularPrecio() {
    let total = 0;

    // Nombres para el resumen
    const nombres = {
        "chico": "Tamaño chico",
        "mediano": "Tamaño mediano",
        "grande": "Tamaño grande",
        "extra-grande": "Tamaño extra grande",
        "archirequetecontragrande": "Tamaño archirequetecontragrande",

	    "entera": "Leche entera",
        "deslactosada": "Leche deslactosada",
        "almendra": "Leche de almendras",
        "avena": "Leche de avena",
        "sinleche": "Sin leche",

        "nutella": "Frappe de nutella",
        "moka": "Frappe de moka",
        "oreo": "Frappe de oreo",
        "mazapan": "Frappe de mazapan",
        "matcha": "Frappe de matcha",
        "taro": "Frappe de taro",

        "crema": "Crema batida",
        "tapioca": "Perlas de tapioca",
        "galleta": "Galletas en trozos"
    };

    // Obtener las opciones seleccionadas
    const seleccionados = document.querySelectorAll(
        'input[data-precio]:checked'
    );

    // Obtener la lista del resumen
    const resumen = document.getElementById("resumen");

    // Limpiar el resumen anterior
    resumen.innerHTML = "";

    // Recorrer las opciones seleccionadas
    seleccionados.forEach(function(opcion) {
        const precio = Number(opcion.dataset.precio);
        const nombre = nombres[opcion.value] || opcion.value;

        // Sumar el precio
        total += precio;

        // Crear un elemento de lista
        const elemento = document.createElement("li");

        // Escribir el nombre y precio
        elemento.textContent = `${nombre} - $${precio}`;

        // Agregarlo al resumen
        resumen.appendChild(elemento);
    });

    // Si no hay opciones seleccionadas
    if (seleccionados.length === 0) {
        const elemento = document.createElement("li");
        elemento.textContent = "Selecciona tus personalizaciones";
        resumen.appendChild(elemento);
    }

    // Actualizar el precio total
    document.getElementById("precio_total").textContent = total;
}

// Deteccion de cambios en las personalizaciones
const opciones = document.querySelectorAll("input[data-precio]");

opciones.forEach(function(opcion) {
    opcion.addEventListener("change", calcularPrecio);
});

// Calculo del precio inicial
calcularPrecio();


// Metodo de entrega

const btnSucursal = document.getElementById("btn-sucursal");
const btnDomicilio = document.getElementById("btn-domicilio");
const seleccion = document.getElementById("seleccion");

// Recoger en tienda
btnSucursal.addEventListener("click", function() {
    seleccion.textContent = "Recoger en tienda";

    btnSucursal.classList.add("activo");
    btnDomicilio.classList.remove("activo");
});

// Envio a domicilio
btnDomicilio.addEventListener("click", function() {
    seleccion.textContent = "Envío a domicilio";

    btnDomicilio.classList.add("activo");
    btnSucursal.classList.remove("activo");
});


//Boton de compra
const btnComprar = document.getElementById("hacer_compra");
const mensajeCompra = document.getElementById("mensaje-compra");

btnComprar.addEventListener("click", function() {

    // Agradecimiento
    mensajeCompra.textContent = "¡Gracias por tu compra!";
    mensajeCompra.className = "mensaje-exito";
});
