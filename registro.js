document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registroForm");
  const cancelar = document.getElementById("cancelarBtn");

  form.addEventListener("submit", (e) => {
    const genero = form.querySelector('input[name="genero"]:checked');
    if (!genero) {
      alert("Seleccione un género.");
      e.preventDefault();
      return;
    }

    const estrato = form.estrato.value.trim();
    if (estrato && !/^[1-5]$/.test(estrato)) {
      alert("Estrato debe ser un número entre 1 y 5.");
      e.preventDefault();
    }
  });

  cancelar.addEventListener("click", () => {
    window.location.href = "pagina1.html";
  });
});
