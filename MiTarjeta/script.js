const sobre = document.getElementById("sobre");
const boton = document.getElementById("boton");

boton.addEventListener("click", function() {

    sobre.classList.toggle("abierta");

    if (sobre.classList.contains("abierta")) {
        boton.textContent = "Cerrar mi carta 💌";
    } else {
        boton.textContent = "Abrir mi carta 💌";
    }

