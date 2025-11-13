// Declaramos el arreglo cada uno con sus atributos
const edades = [
  {
    persona: "Karol",
    edad: 18,
  },{
    persona: "Geraldo",
    edad: 3
  },{
    persona: "Sebastian",
    edad: 24
  },{
    persona: "Jhon",
    edad: 12
  },{
    persona: "Nicolle",
    edad: 55
  }
]

// Hacemos un ciclo en el cual nos devuelva solo las personas mayores de 18 años
for (const personas of edades) {
  if (personas.edad >= 18) {
    console.log(`Las personas ${personas.persona} tienen ${personas.edad}`);
    // Aqui imprimimos en el log solo las personas que tienen 18 años o más
  }
}
