const params = new URLSearchParams(location.search);
const id = params.get("id");
const producto = PRODUCTOS.find(p => p.id === id);
const WHATSAPP = "573212743496";
if (!producto) {
  location.href = "productos.html";
} else {
    document.title = producto.nombre + " | La Chucha";
    document.getElementById("nombre").textContent = producto.nombre;
    document.getElementById("descripcion").textContent = producto.descripcion;
    document.getElementById("visor").src = producto.modelo;    
    document.getElementById("visor").setAttribute("orientation", producto.orientacion || "0deg 0deg 0deg");  
  const formato = n => "$" + n.toLocaleString("es-CO");
  const contTamanos = document.getElementById("tamanos");
  const textoPrecio = document.getElementById("precio");
  let tamanoActual = producto.tamanos[0];

  function mostrarPrecio() {
    textoPrecio.textContent = formato(tamanoActual.precio);
  }

  producto.tamanos.forEach(t => {
    const boton = document.createElement("button");
    boton.className = "opcion";
    boton.textContent = t.nombre;
    if (t === tamanoActual) boton.classList.add("activa");
    boton.addEventListener("click", () => {
      tamanoActual = t;
      mostrarPrecio();
      contTamanos.querySelectorAll(".opcion").forEach(b => b.classList.remove("activa"));
      boton.classList.add("activa");
    });
    contTamanos.appendChild(boton);
  });
  if (producto.tamanos.length === 1) document.getElementById("bloque-tamanos").style.display = "none";
  const visor = document.getElementById("visor");
  const contColores = document.getElementById("colores");
  let colorActual = producto.colores[0];

  const nombreColor = document.getElementById("nombre-color");
  nombreColor.textContent = colorActual;

  function pintarModelo() {
    const material = visor.model.materials[0];
    material.pbrMetallicRoughness.setBaseColorFactor(COLORES[colorActual]);
  }

  visor.addEventListener("load", pintarModelo);

  producto.colores.forEach(c => {
    const punto = document.createElement("button");
    punto.className = "punto";
    punto.style.setProperty("--c", COLORES[c]);
    punto.title = c;
    if (c === colorActual) punto.classList.add("activa");
    punto.addEventListener("click", () => {
      colorActual = c;
      nombreColor.textContent = c;
      pintarModelo();
      contColores.querySelectorAll(".punto").forEach(b => b.classList.remove("activa"));
      punto.classList.add("activa");
    });
    contColores.appendChild(punto);
  });
  const botonWA = document.getElementById("whatsapp");

  function actualizarWhatsapp() {
    const mensaje = `Hola, quiero pedir: ${producto.nombre}, tamaño ${tamanoActual.nombre}, color ${colorActual} (${formato(tamanoActual.precio)}).`;
    botonWA.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje);
  }

  actualizarWhatsapp();
  mostrarPrecio();
}