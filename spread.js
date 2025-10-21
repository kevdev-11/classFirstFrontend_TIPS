//Arreglo de strings.
let array = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

//EJEMPLO 1 - SIN spread
const [day, , , ,restDay] = array //Al colocar una variable de arreglos, por cada día se puede definir
//los datos estructurados de ese arreglo, consiguiendo llamar a los días dentro del "array", usando "day".
// Es cómo si se estuviera llamando una función.

console.log(restDay) // el resultado debe ser "friday".


//EJEMPLO 2 - USANDO SPREAD método

const [day1, day2, ...otherDays] = array
//en el siguiente ejemplo, tenemos la misma situación que la anterior sólo que se colocan unos "..." que
// lo que hacen es OBTENER todos los valores restantes dentro del array. Esto se le conoce cómo "SPREADs".
console.log(otherDays) //Ahora se realiza el llamado al arreglo original, el resultado debe ser:
// ['wednesday', 'thursday', 'friday', 'saturday', 'sunday'] --> Esto porque sólo en las variables day1 y 2 se muestran: lunes y martes.