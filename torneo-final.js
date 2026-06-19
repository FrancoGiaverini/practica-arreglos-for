let nombres = ["Sora", "Kai", "Luna", "Max", "Nia"];
let puntajes = [120, 85, 200, 60, 150];

// Tu tarea (resuélvela en este archivo):
// Resuelve los 7 pasos de la misión, en orden.
// Tip: hazlo paso por paso y abre tu página (F12) para ir revisando.

console.log("Compiten", nombres.length, "jugadores");

for (let i = 0; i < nombres.length; i++) {
    console.log(`Jugador ${i + 1}: ${nombres[i]} - ${puntajes[i]} puntos`);
}

let puntajeTotal = puntajes.reduce((acumulador, puntaje) => acumulador + puntaje, 0);
let promedio = puntajeTotal / puntajes.length;

console.log("Puntaje total:", puntajeTotal);
console.log("Promedio:", promedio);


let puntajeMaximo = Math.max(...puntajes);
console.log("Puntaje más alto:", puntajeMaximo);


let puntajesSobrePromedio = puntajes.filter(puntaje => puntaje > promedio);

console.log("Puntajes sobre el promedio:", puntajesSobrePromedio);


let ranking = [...puntajes].sort((a, b) => b - a);

console.log("Ranking:", ranking);


let indiceGanador = puntajes.indexOf(puntajeMaximo);

console.log("Ganador:", nombres[indiceGanador]);