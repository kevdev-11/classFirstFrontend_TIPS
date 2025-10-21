//Objeto de elementos
const data = {
    username: "Albert",
    id: 3455,
    mail: "sandovalAlb@def.x"
}
//Ejemplo 1: esta es la solución común para encontrar dentro de un objeto con sus respectivos parámetros
// aquellos valores (datos) de la estructura. Este es la forma original de hacerlo.
//console.log(data.id) // el resultado debe ser -> 3455.

//Ejemplo 2:
//Lo que está ocurriendo aquí es lo que se le conoce cómo una DESESTRUCTURACIÓN de los valores que contienen
// Los parámetros del objeto en sí
const {username, id, mail} = data; // esta forma es mas sencilla para llamar directamente a los valores.

console.log(username) //el resultado será "Albert".