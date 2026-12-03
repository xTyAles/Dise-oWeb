const tarjetas = document.querySelectorAll(".tarjeta");
const buscador = document.getElementById("buscador");

if (buscador) {
    buscador.addEventListener("input", () => {
        const texto = buscador.value.toLowerCase();

        tarjetas.forEach((tarjeta) => {
            const nombre = tarjeta.querySelector("h3").textContent.toLowerCase();
            tarjeta.style.display = nombre.includes(texto) ? "block" : "none";
        });
    });
}