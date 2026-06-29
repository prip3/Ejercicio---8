var capacidadMaxima = 1500;
var cargaActual = 0;
var pesoCaja;

while (cargaActual < capacidadMaxima) {

    pesoCaja = parseFloat(prompt(
        "Carga actual: " + cargaActual + " kg\n" +
        "Capacidad máxima: " + capacidadMaxima + " kg\n\n" +
        "Ingrese el peso de la caja (0 para finalizar):"
    ));

    if (pesoCaja == 0) {
        alert("Carga finalizada por el operario.");
        break;
    }

    if (cargaActual + pesoCaja > capacidadMaxima) {
        alert("⚠️ No se puede cargar la caja. Supera la capacidad del camión.");
    } else {
        cargaActual = cargaActual + pesoCaja;
        alert("Caja cargada correctamente. Total actual: " + cargaActual + " kg");
    }

    if (cargaActual == capacidadMaxima) {
        alert("Camión completo. Capacidad máxima alcanzada.");
        break;
    }
}