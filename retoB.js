// Aqui volvemos a declarar las verduras
const verduras = ["Brocoli", "Habichuela", "Apio", "Espinacas"]
  console.log(verduras); // Mostramos en el log los valores
for (
    let i = 0;
    i <= 4;
    i ++
){
  // ¿Cuándo es más útil for?
  console.log("Aqui es mas util cuando queremos saber su posición, su valor e inclusive como avanza.");
  
}

for (let verdura of verduras) {
  console.log("Las verduras en la canasta son: ", verdura) // Mostramos el arreglo final
}

// ¿Cuándo es más útil for...of?
console.log("Este es mas util cuando simplemente queremos saber el valor");
