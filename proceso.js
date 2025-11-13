// ==================== CONFIGURACIÓN INICIAL ====================

document.addEventListener("DOMContentLoaded", () => {
  const pantallaInicio = document.getElementById("pantalla-inicio");
  const calculadora = document.getElementById("calculadora-principal");
  const botonInicio = document.getElementById("iniciar-calculadora");
  const formulario = document.getElementById("notas");
  const resultadoDiv = document.getElementById("resultado");
  const botonLimpiar = document.getElementById("limpiar");
  const body = document.querySelector("body"); // referencia directa al body

  // ==================== ESTADO INICIAL ====================
  calculadora.style.display = "none"; // Ocultar calculadora al cargar

  // ==================== TRANSICIÓN ENTRE PANTALLAS ====================
  botonInicio.addEventListener("click", () => {
    pantallaInicio.classList.add("oculto");

    setTimeout(() => {
      pantallaInicio.style.display = "none";
      calculadora.style.display = "block";
      calculadora.classList.remove("oculto");
      calculadora.classList.add("visible");
    }, 600);
  });

  // ==================== LÓGICA DE CÁLCULO ====================
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);

    // Validar notas ingresadas
    if (isNaN(nota1) || isNaN(nota2) || nota1 < 0 || nota1 > 5 || nota2 < 0 || nota2 > 5) {
      resultadoDiv.textContent = "⚠️ Por favor, ingresa notas válidas entre 0 y 5.";
      resultadoDiv.style.color = "#e07a5f";
      resultadoDiv.classList.add("mostrar");
      body.classList.remove("tema-verde", "tema-rojo");
      return;
    }

    // Calcular nota mínima para alcanzar 3.0 final
    const notaMinima = (3 - (nota1 * 0.33 + nota2 * 0.33)) / 0.34;
    let mensaje = "";

    if (notaMinima > 5) {
      mensaje = `😢 Necesitas ${notaMinima.toFixed(2)} para aprobar. Es imposible (supera 5.0).`;
      resultadoDiv.style.color = "#e07a5f";
      body.classList.remove("tema-verde");
      body.classList.add("tema-rojo");
    } else if (notaMinima < 0) {
      mensaje = "🎉 Ya tienes suficiente para aprobar con más de 3.0. ¡Excelente trabajo!";
      resultadoDiv.style.color = "#81b29a";
      body.classList.remove("tema-rojo");
      body.classList.add("tema-verde");
    } else {
      mensaje = `📘 Necesitas al menos una nota de ${notaMinima.toFixed(2)} en el tercer corte para aprobar.`;
      resultadoDiv.style.color = "#81b29a";
      body.classList.remove("tema-rojo");
      body.classList.add("tema-verde");
    }

    resultadoDiv.textContent = mensaje;
    resultadoDiv.classList.add("mostrar");
  });

  // ==================== LIMPIAR FORMULARIO ====================
  botonLimpiar.addEventListener("click", () => {
    formulario.reset();
    resultadoDiv.textContent = "";
    resultadoDiv.classList.remove("mostrar");

    // Restaurar tema original
    body.classList.remove("tema-verde", "tema-rojo");
  });
});
