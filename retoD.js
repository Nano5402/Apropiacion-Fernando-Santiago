// Declaramos las constantes
const inventario = [  // Hacemos el arreglo para el inventario
  {
    nombre: "Ariel",   // Aqui hacemos los atributos de cada objeto
    cantidad: 55,
    precio: 22000,
    bodega: 10
  }, {
    nombre: "Margarita",
    cantidad: 22,
    precio: 2500,
    sabor: "Limon"
  }, {
    nombre: "FreskaLeche",
    precio: 6000,
    volumen: 1100
  }];

for (const item of inventario) {
    console.log("El nombre de los productos son: ", item.precio);
    // Aqui ya imprimos el precio de los items
  }