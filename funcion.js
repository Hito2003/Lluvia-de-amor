document.addEventListener("DOMContentLoaded", function () {
// Crear palabras "Te amo" cayendo
function createLove() {
  const love = document.createElement("div");
  love.classList.add("love");
  love.textContent = "Te amo";
  love.style.left = Math.random() * window.innerWidth + "px";
  const duration = 3 + Math.random() * 3;
  love.style.animation = `fall ${duration}s linear`;
  document.body.appendChild(love);

  setTimeout(() => {
    love.remove();
  }, 6000);
}

function crearMultiplesAmores(cantidad) {
  for(let i = 0; i < cantidad; i++) {
    // Añade un pequeño retraso aleatorio para que no aparezcan todos al mismo tiempo
    setTimeout(createLove, Math.random() * 1000);
  }
}

// Crear 10 "Te amo" cada segundo
setInterval(() => crearMultiplesAmores(10), 1000);

setInterval(createLove, 300); // cada 300ms cae un nuevo "Te amo"


 document.addEventListener("click", function (e) {
  const cantidad = 20; // número de partículas por explosión

  for (let i = 0; i < cantidad; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // Posición inicial (donde se hizo clic)
    particle.style.left = `${e.clientX}px`;
    particle.style.top = `${e.clientY}px`;

    // Dirección aleatoria para cada partícula
    const angle = (Math.PI * 2 * i) / cantidad;
    const distance = 80 + Math.random() * 40; // entre 80px y 120px

    const dx = Math.cos(angle) * distance + "px";
    const dy = Math.sin(angle) * distance + "px";

    particle.style.setProperty("--dx", dx);
    particle.style.setProperty("--dy", dy);

    document.body.appendChild(particle);

    // Quitarla después de animarse
    setTimeout(() => {
      particle.remove();
    }, 800);
  }
});
});