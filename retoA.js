// Declaramos las verduras
const verduras = ["Brocoli", "Habichuela", "Apio", "Espinacas"]

verduras.push("Pimenton") // Agregamos una verdura nueva al final

console.log(verduras); // Mostramos el resultado despues de agregar la verdura nueva

verduras.pop() // Eliminamos la ultima verdura

console.log(verduras); // Volvemos a mostrar el resultado despues de eliminar la ultima verdura

verduras.unshift("Calabacin") // Agregamos una nueva verdura al inicio

console.log(verduras); // Mostramos el resultado de agregar una verdura al inicio

verduras.shift() // Eliminamos la verdura que agregamos al inicio

console.log(verduras); // Mostramos el resultado en el LOG

console.log("Tenemos al finalizar un total de: ", verduras.length);
