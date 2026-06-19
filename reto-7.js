let ventas = [3000, 5500, 1200, 8000];

// Tu tarea (resuélvela en este archivo):
// 1) Calcula el total vendido
// 2) Calcula el promedio

let total = ventas.reduce((acumulador, venta) => acumulador + venta, 0);
let promedio = total / ventas.length;

console.log("Total vendido:", total);
console.log("Promedio:", promedio);