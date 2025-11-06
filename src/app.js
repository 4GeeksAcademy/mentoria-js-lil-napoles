import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");
};


/// datos
// primitivos
/*  
texto --> string ---> '', "", ``
numeros --> number --> 1 1.5 85 
null --> vacio
undefined --> no tiene valor/ valor no definido
NaN --> not a number --> no es un numero
booleanos --> boolean --> true / false --> 1 / 0
*/
console.log('pepe')
console.log(56*'pepe')


//objetos
const obj = {} //los objetos se definen por {}
// se utilizan pares de llave: valor 
//los objetos van a describir algo

const person = {
  nombre: 'pepe',
  edad: 55,
  vive: true
}

//arr --> es una coleccion de datos, NO tiene que describir algo, los datos NO tienen porque estar relacionados
// se definen con []
//const arr = ['banana', 'fresa', 'sandia']

//variables
/*
var --> no se usa
let ---> uan variable que permite reasignacion de valor
const --> no permite reasignacion de valor
*/

// asignamos valor
let fruta = 'fresa'
console.log('fruta en linea 51',fruta)
//reasignacion de valor
fruta = 'pera'
console.log('fruta en linea 54',fruta)
//asignar
const version = 0.2
// no se puede reasignar
//version = 0.3 ---> no se puede hacer


//   indices 0 1  2  3  4  5
const arr = [7,10,11,58,54,39]
console.log(arr) // [7,10,11,58,54,39]
console.table(arr)
///acceder a uyn valor especifico dentro de array. 
// Utilizamos la posicion (indice) del valor que queremos que nos devuelva entre los corchetes
console.log(arr[0]) // 7
console.log(arr[4]) // 54


console.log() //--> mostrar por consola lo que pongas en los ()


const newArr = [1,2,3,4,5,2,1,5,2,41,6,74,2,8967,32,987,6,98,65,98,654,98,87,352,786,6,49687,563,1897,3,4687,1,2,3,4,5,2,1,5,2,41,6,74,2,8967,32,987,6,98,65,98,654,98,87,352,786,6,49687,563,1897,3,4687,1,2,3,4,5,2,1,5,2,41,6,74,2,8967,32,987,6,98,65,98,654,98,87,352,786,6,49687,563,1897,3,4687,1,2,3,4,5,2,1,5,2,41,6,74,2,8967,32,987,6,98,65,98,654,98,87,352,786,6,49687,563,1897,3,4687]

//loops, ciclos, iteraciones, bucles

// bucles empiezan por for

// for of ---> itera por valores 
// for in ---> itera por posiciones/indices

for (let variable of newArr) {
  //bloque de codigo / alcance
  // variable va a tomar como valor cada uno de los elementos dentro del array
  // no accede a los indices
  console.log(variable)
}

console.log('se termino el loop')


for (let indice in newArr) {
  //bloque de codigo / alcance
  // indice va a tomar como valor los indices del array
  console.log(indice)
  console.log(newArr[indice])

}
//for (let variable_de_iteracion of/in array_a_iterar) {
// bloque de codigo
//}

const who = ['pepe', 'lola', 'maria', 'barbara','pepe', 'lola', 'maria', 'barbara']
//random / aleatorio

console.log(Math.random)//llamar a la funcion/metodo
console.log(Math.random()) // ejecucion de funcion/metodo
// el metodo random devuelve un numero aleatorio entre 0 y 1
//un metodo es una funcion que pertenece a una clase
//cuando un evento es el que ejecuta una funcion/metodo, la funcion/metodo se escribe sin ()--> se llama callback

console.log(Math.random()*10) //  devuelve un numero entre 0 y 10. el 10 nunca lo devuelve
console.log(Math.random()*who.length) // propiedad NO se ejecuta. Metodo, se ejecuta
console.log(who.length) // devuelve largo del array
//Math.floor --> recibe como parametro un numero decimal ej: 3.9 y devuelve el numero entero mas cercano que seria en este caso 3 
console.log(Math.floor(Math.random()*who.length))
let randomWhoIndex = Math.floor(Math.random()*who.length)
console.log(who[randomWhoIndex])

//principio LIFO --> last in first out --> ultimo en entrar es el primero en salir 
/*
Math.floor(Math.random()*who.length)
Math.floor() cando se va a ejecutar, recibe como dato Math.random()*who.length
se ejecuta Math.random()*who.length 
elo resultado lo recibe el floor
devuelve el numero entero

*/

// ojo, el array empieza en posicion 0
// el length comienza a contar desde 1