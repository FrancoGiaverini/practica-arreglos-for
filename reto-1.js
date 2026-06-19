let mochila = ["cuerda", "linterna", "mapa", "brújula"];

// Tu tarea (resuélvela en este archivo):
// 1) Muestra el PRIMER objeto
// 2) Muestra el ÚLTIMO objeto (usa .length, no el número)
// 3) Muestra cuántos objetos hay
// 4) Cambia "mapa" por "GPS" y muestra la mochila


console.log("Primer objeto:",mochila[0]);
console.log("Último objeto:",mochila[mochila.length - 1]);
console.log("Total:",mochila.length);
mochila[2] = "GPS";
console.log("mochila",mochila);