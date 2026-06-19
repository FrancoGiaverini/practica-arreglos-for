let usuarios = ["ana_22", "beto_99", "carla_07"];

// Tu tarea (resuélvela en este archivo):
// 1) ¿Existe "beto_99"?  (true / false)
// 2) ¿Posición de "carla_07"?
// 3) Con un for + break, muestra el PRIMER usuario que contenga "_0"

console.log(usuarios.includes("beto_99"));
console.log(usuarios.indexOf("carla_07"));
for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].includes("_0")) {
        console.log(usuarios[i]);
        break;
    }
}