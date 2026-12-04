// Panel de control de YoLo.
// Por ahora el robot está simulado.
// Los botones muestran los comandos en la página.

const estado = document.getElementById("estado");
const historial = document.getElementById("historial");
const botones = document.querySelectorAll("[data-comando]");

const mensajes = {
  adelante: "Avanzando",
  atras: "Retrocediendo",
  izquierda: "Girando a la izquierda",
  derecha: "Girando a la derecha",
  stop: "Robot detenido",
};
function enviarComando(comando) {
  estado.textContent = mensajes[comando];
  agregarAlHistorial(comando);
}

function agregarAlHistorial(comando) {
  const item = document.createElement("li");
  const hora = new Date().toLocaleTimeString("es-AR");

  item.textContent = `${hora} · ${mensajes[comando]}`;
  historial.prepend(item);

  while (historial.children.length > 5) {
    historial.lastElementChild.remove();
  }
}
botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    enviarComando(boton.dataset.comando);
  });
});
