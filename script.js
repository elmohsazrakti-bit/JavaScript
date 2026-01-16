// DEBES TRABAJAR SIEMPRE SOBRE ESTE ARCHIVO

/* 
Te dejamos un pequeño ejemplo del funcionamiento del console.log para que puedas comprobar tu código en la consola del navegador.
Para ello debes utilizar la extensión Live Server de Visual Studio Code. Y desde el navegador entrar en las opciones para desarrolladores.
Recuerda que para abrir la consola debes presionar F12 o los tres puntos/rayas situados en la esquina superior derecha.
 */

let mensajePrueba = "Esto es un mensaje de prueba almacenado en una variable";
console.log("Podemos utilizar tanto texto como variables: " + mensajePrueba);



// EJERCICIO 1 - Conversion de euros a rupias mediante un condicional

// 1. Definimos la constante de la tasa de conversión
const TASA_RUPIA = 88.45;

// 2. Definimos la variable con la cantidad de euros a convertir
// Puedes cambiar este valor
let eurosIntroducidos = 10; 

// 3. Estructura condicional para validar y convertir
if (eurosIntroducidos > 0) {
    // Si la cantidad es válida, realizamos el cálculo
    let resultadoRupias = eurosIntroducidos * TASA_RUPIA;
    
    // Mostramos el resultado por consola
    console.log(eurosIntroducidos + "€ equivalen a " + resultadoRupias + " rupias.");
} else {
    // Si la cantidad es 0 o menor, devolvemos el mensaje de error
    console.log("Error: La cantidad de euros debe ser mayor a 0.");
}










// EJERCICIO 2 - Cuadrado y cubo de los 10 primeros numeros naturales (1 al 10) con un bucle while

// Inicializamos la variable contador en 1
let numeroActual = 1;

// Definimos una constante para el límite máximo
const LIMITE = 10;

// Iniciamos el bucle while que se ejecutará mientras el número sea menor o igual a 10
while (numeroActual <= LIMITE) {
    
    // Calculamos el cuadrado y el cubo y los guardamos en variables
    let cuadrado = numeroActual * numeroActual;
    let cubo = numeroActual * numeroActual * numeroActual;

    // Imprimimos el resultado con el formato solicitado
    console.log("Número: " + numeroActual + ", Cuadrado: " + cuadrado + ", Cubo: " + cubo);

    // Incrementamos el contador para que el bucle avance
    numeroActual++;
}










// EJERCICIO 3 - Tabla de multiplicar de los números 5, 6 y 7 mediante un solo bucle for anidado


// Definimos los límites en constantes
const INICIO_TABLAS = 5;
const FIN_TABLAS = 7;
const MULTIPLICADOR_MAX = 10;

// Controla qué tabla estamos calculando (del 5 al 7)
for (let i = INICIO_TABLAS; i <= FIN_TABLAS; i++) {
    
    console.log("--- Tabla del " + i + " ---");

    // Se ejecuta 10 veces por cada vuelta del bucle exterior
    for (let j = 1; j <= MULTIPLICADOR_MAX; j++) {
        let resultado = i * j;
        
        // Imprimimos con el formato solicitado: "5 x 1 = 5"
        console.log(i + " x " + j + " = " + resultado);
    }
    
    // Añadimos un espacio en blanco visual en la consola entre tablas
    console.log(""); 
}








// EJERCICIO 4 - Comprobación de la edad de un usuario con un condicional anidado o un condicional multiple




// Definimos las constantes para los límites de edad
const EDAD_MINIMA = 18;
const EDAD_MAXIMA = 35;

// Variable con la edad del usuario (puedes cambiar este número para probar)
let edadUsuario = 25; 

// Condicional múltiple para evaluar la edad
if (edadUsuario < EDAD_MINIMA) {
    // Caso 1: Menor de 18
    console.log("No puedes solicitar el carnet joven, eres menor de edad.");

} else if (edadUsuario >= EDAD_MINIMA && edadUsuario <= EDAD_MAXIMA) {
    // Caso 2: Entre 18 y 35 (ambos inclusive)
    console.log("Perfecto, cumples con los requisitos de edad.");

} else {
    // Caso 3: Mayor de 35
    console.log("Lo sentimos, has superado la edad para solicitar el carnet joven.");
}