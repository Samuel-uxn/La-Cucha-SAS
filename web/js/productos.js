const COLORES = {
    "Blanco":   "#ececee",
    "Negro":    "#1d1d20",
    "Rojo":     "#e5383b",
    "Azul":     "#3a86ff"
};
const PRODUCTOS = [
    {
        id: "topper-feliz-dia",              
        nombre: "Topper Feliz Día",
        descripcion: "Topper para decorar tortas, impreso en 3D.",
        colores: ["Rojo", "Blanco", "Negro"],
        tamanos: [
            {nombre: "11 cm", precio: 2500},
            {nombre: "14 cm", precio: 3500}
        ],
        modelo: "assets/modelos/feliz-dia.glb",
        orientacion: "180deg 270deg 0deg",
        destacado: true,
        credito: ""                          
  },
  {
        id: "topper-feliz-cumple",
        nombre: "Topper Feliz Cumpleaños",
        descripcion: "Topper Feliz Cumpleaños para tortas.",
        colores: ["Rojo", "Blanco", "Negro", "Azul"],
        tamanos: [
            {nombre: "11 cm", precio: 2500},
            {nombre: "14 cm", precio: 4000}
        ],        modelo: "assets/modelos/feliz-cumpleanos.glb",
        orientacion: "180deg 270deg 0deg",
        destacado: true,
        credito: ""
  },
  {
        id: "topper-happy-birthday",
        nombre: "Topper Happy Birthday",
        descripcion: "Topper Happy Birthday para tortas.",
        colores: ["Rojo", "Blanco", "Negro", "Azul"],
        tamanos: [
            {nombre: "11 cm", precio: 2500},
            {nombre: "14 cm", precio: 3500},
            {nombre: "20 cm", precio: 7000}
        ],        modelo: "assets/modelos/happy-birthday.glb",
        orientacion: "180deg 270deg 0deg",
        destacado: true,
        credito: ""
  },
  {
        id: "sello-personalizado",
        nombre: "Sello Personalizado",
        descripcion: "Sello Personalizados, impreso en 3D con tu logo o diseño.",
        colores: ["Rojo", "Blanco", "Negro", "Azul"],
        tamanos: [
            {nombre: "Único", precio: 9000},
        ],        
        modelo: "assets/modelos/sello.glb",
        orientacion: "0deg 270deg 0deg",
        destacado: true,
        credito: ""
  }

];