// Abrir y cerrar el menú en el celular
document.querySelector(".burger").addEventListener("click", () => {
  document.body.classList.toggle("menu-open");
});

// Hacer aparecer los elementos al bajar
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".rv").forEach((el) => observador.observe(el));