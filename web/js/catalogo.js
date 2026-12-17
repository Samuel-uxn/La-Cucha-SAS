const formato = n => "$" + n.toLocaleString("es-CO");

function pintar(visor, color) {
  visor.model.materials[0].pbrMetallicRoughness.setBaseColorFactor(COLORES[color]);
}

function crearTarjeta(p) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "card rv";

  const precios = p.tamanos.map(t => t.precio);
  const desde = p.tamanos.length > 1 ? "Desde " : "";

  tarjeta.innerHTML = `
    <a class="card-enlace" href="producto.html?id=${p.id}">
      <model-viewer src="${p.modelo}" orientation="${p.orientacion || "0deg 0deg 0deg"}" loading="lazy" interaction-prompt="none" shadow-intensity="1" alt="${p.nombre}"></model-viewer>
      <h3>${p.nombre}</h3>
    </a>
    <div class="f">
      <div class="mini"></div>
      <span class="precio">${desde}${formato(Math.min(...precios))}</span>
    </div>`;

  const visor = tarjeta.querySelector("model-viewer");
  const contColores = tarjeta.querySelector(".mini");

  visor.addEventListener("load", () => pintar(visor, p.colores[0]));

  p.colores.forEach(c => {
    const punto = document.createElement("button");
    punto.className = "punto";
    punto.style.setProperty("--c", COLORES[c]);
    punto.title = c;
    punto.addEventListener("click", () => {
      pintar(visor, c);
      contColores.querySelectorAll(".punto").forEach(b => b.classList.remove("activa"));
      punto.classList.add("activa");
    });
    contColores.appendChild(punto);
  });
  contColores.firstChild.classList.add("activa");

  return tarjeta;
}
const destacados = document.getElementById("destacados");
if (destacados) PRODUCTOS.filter(p => p.destacado).forEach(p => destacados.appendChild(crearTarjeta(p)));
const catalogo = document.getElementById("catalogo");
if (catalogo) PRODUCTOS.forEach(p => catalogo.appendChild(crearTarjeta(p)));