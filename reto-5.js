let notas = [3.5, 6.0, 4.2, 2.8, 7.0, 5.5];

// Tu tarea (resuélvela en este archivo):
// 1) Filtra solo las notas >= 4.0
// 2) Muestra el arreglo filtrado y cuántas son

let aprobadas = notas.filter(nota => nota >= 4.0);

console.log("Notas aprobadas:", aprobadas);
console.log("Cantidad de aprobadas:", aprobadas.length);