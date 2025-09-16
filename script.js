document.getElementById("mentoriaForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const materia = document.getElementById("materia").value;
  const mensaje = document.getElementById("mensaje").value.trim();
  const respuesta = document.getElementById("respuesta");

  if (nombre && materia && mensaje) {
    respuesta.innerText = `✅ Gracias ${nombre}, tu solicitud de mentoría en ${materia} ha sido enviada. Un profesor se pondrá en contacto contigo pronto.`;
    respuesta.style.color = "green";

    // Reset form
    document.getElementById("mentoriaForm").reset();
  } else {
    respuesta.innerText = "⚠ Por favor, completa todos los campos antes de enviar.";
    respuesta.style.color = "red";
  }
});
