//Prueba dura 2 horas - lifecoding (programar, explicar y hacer unos cuántos ejercicios)
// Puesto junior frontend- Javascript vanilla + node js
//Análisis de datos, procesamiento y monitorización (España)
//Rango salarial: 19500 euros al año

//DATO: Trainee es alguien sin experiencia práctica pero con conocimiento
//DATO2: Junior es quien tiene 1 año de práctica y conocimiento (generalmente limitado)

//¿que es lo que esperan?
// -> ejercicio de asincronia
// -> llamadas a la API y creación de API REST
// -> callback vs promises
// _> encontrar errores en el código
//_> Buenas prácticas y refactorización



import net from 'node:net'
import { callback } from 'node:util'

export const ping = (ip, callback) => {
    const startTime = process.hrtime()
    const client = net.connect({ port: 80, host: ip}, ()=>{ //aqui está esperando el net.connect(con el puerto e ip) para luego procesar todo lo interno 
        client.end()
        // return { time: process.hrtime(startTime), ip}
        callback(null, { time: process.hrtime(startTime), ip})
    })
    client.on('error', (err)=>{
        callback(err)
        // throw err //<--- NO FUNCIONA
        client.end() //código inaccesible usando (throw err) se cambia por un callback
    })
}



ping('mid.dev', (err, info)=>{
    if(err){
        console.error(err)
    }else{
        console.log(info)
    }
})

// 1. funcion que no funciona cómo se espera
// 2. este es un callback (investigar mejor cómo funciona)
// 3. hacer las pruebas unitarias con xxxx.test.js

//EJERCICIO 2 ## cambiar de callback a promesa

//Las promesas son objetos que construyen y se condicionan para
//rechazar o aceptar las peticiones

export function obtenPromesa() { //había un parámtro "callback"
    return new Promise((resolve)=>{
        setTimeout(() =>{
            resolve(null, data, "datos importantes")
            // callback(null, {data:"datos importantes"});
    }, 2000);
    })
}

//await
//const info = await obtenPromesa()
//console.log(info)

//EJERCICIO#3 Identificar errores en el código

export const processArchivo =() =>{
    fs.readFile('input.txt', 'utf8', (error, content)=>{
        if(error){
            console.error('error lecture', error.message);
            callback(error)
        }
        const textProcess = content.toUpperCase();
        
        fs.writefile('output.txt', textProcess, error =>{
            if(error){
                console.error('err to save docs', error.message);
                callback(error)
            }
        
        console.log('docs proccesed and saved');
        callback(null)
    });
    });
}

//VIEJO MODO DE CONFIG PARA 'READFILE'
fs.readFile('input.txt', 'utf8', ()=>{
    console.log('este es el método antiguo')
});

//NUEVO MODO DE CONFIG (el mejor) 10-10-2023
fs.promises.readFile('input.txt', 'utf8').then(()=>{
    console.log('el nuevo método')
})

//o con await
await fs.promises.readFile('input.txt', 'utf8')

//EJERCICIO#4 solucionar la lectura de archivos usando la Promise

import fs from 'node:fs'
// import { readFileSync } from 'node:fs/promises'

export async function readFiles(){
    console.time('leer archivo')
    const [archivo1, archivo2, archivo3] = await Promise.allSettled([
    fs.readFileSync('archivo.txt', 'utf8'),
    fs.readFileSync('archivo.txt', 'utf8'),
    fs.readFileSync('archivo.txt', 'utf8'),
    ]
    // const archivo1 = fs.readFileSync('archivo.txt', 'utf8');
    // const archivo2 = fs.readFileSync('archivo.txt', 'utf8');
    // const archivo3 = fs.readFileSync('archivo.txt', 'utf8');
    // ).catch(err =>{
    //     console.log(err)
    //     return[]
    // })
    )

    console.timeEnd('leer archivo')
    return `${archivo1} ${archivo2} ${archivo3}`
}

//EJERCICIO #5
export async function delay (time) {
    return new Promise (resolve =>{
        setTimeout(resolve)
    }, time)
}

//EJERCICIO #6 Crear un DotEnv
//NOTA: Buscar acerca del patron modulo (module-pattern)
//
import fs from 'node:fs'

export function config({path = '.env' } ={}) {
    try{
        const env = fs.readFileSync(path, 'utf8')
        const lines = env.split('\n')

        lines.forEach(line => {
            const [key, ...value] = line.split('=')
            const joinedValue = value.join('=')

            const hashQuotes = joinedValue.startsWith('=') &&
            joinedValue.endsWith('=')

            const valueToStore = hashQuotes ? joinedValue.slice(1, -1) 
            : joinedValue

            process.env[ key = valueToStore ]
        });
    } catch(error) {
        console.log(error)
    }
}

const dotenv = {
    config
}

export default dotenv

//transformar array a string:
// string -> array ---> array.split('34','3', 'undefined')
