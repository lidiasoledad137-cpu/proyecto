/* Funciones generales del sitio Santa Catalina de Siena */
document.addEventListener("DOMContentLoaded", function () {
  // Actualiza automáticamente el año del pie de página.
  document.querySelectorAll("[data-year]").forEach(function (elemento) {
    elemento.textContent = new Date().getFullYear();
  });

  // Envía los datos del formulario a WhatsApp (no almacena información en un servidor).
  const formulario = document.getElementById("formContacto");
  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();

      if (!formulario.reportValidity()) return;

      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const telefono = document.getElementById("telefono").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();
      const estado = document.getElementById("estadoFormulario");

      const texto = [
        "Hola, deseo realizar una consulta al Centro Santa Catalina de Siena.",
        "",
        "Nombre: " + nombre,
        correo ? "Correo: " + correo : "",
        telefono ? "Celular: " + telefono : "",
        "",
        "Consulta: " + mensaje
      ].filter(Boolean).join("\n");

      const numeroWhatsApp = "59171362600";
      const enlace = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(texto);

      if (estado) {
        estado.textContent = "Se abrirá WhatsApp con tu consulta. Revisa el mensaje y presiona Enviar para compartirlo con el centro.";
      }
      window.open(enlace, "_blank", "noopener,noreferrer");
    });
  }
});