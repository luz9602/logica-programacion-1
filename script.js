//---------------------------------------- INSTRUCCIONES --------------------------------------

/*Crear un programa en Javascript que realice lo siguiente:
Debe solicitar al usuario 3 números por prompt y guardarlos en sus respectivas variables.
Debe analizar los números, identificar cual es el número mayor, el número del centro y el número menor.
Debe imprimir los números por consola o por el DOM ordenados de mayor a menor, y de menor a mayor.
Debe ser capaz de identificar si los números son iguales e imprimir un mensaje por consola o por el DOM 
diciendo que los números son iguales.

Prueba tu programa con las siguientes entradas para asegurarte que funcione correctamente:
Entradas: 
4, 4, 2.
Salida:
4, 4, 2.
2, 4, 4.
Entradas: 
4, 2, 4.
Salida:
4, 4, 2.
2, 4, 4.
Entradas: 
2, 4, 4.
Salida:
4, 4, 2.
2, 4, 4.
*/

//---------------------------------------- EJERCICIO --------------------------------------

/* Solicitamos los datos al usuario Usando Number() para convertir el texto que el usuario ingrese
  a un número entero.*/
//let num1 = Number(prompt("Ingresa el primer número:"));
//let num2 = Number(prompt("Ingresa el segundo número:"));
//let num3 = Number(prompt("Ingresa el tercer número:"));

// Hay que asignar los números en un array.
//let numeros = [num1, num2, num3];

// Hay que verificar si todos los números son iguales para que mostrar el mensaje al usuario 
//if (num1 === num2 && num2 === num3) {
   // console.log("Los números son iguales (" + num1 + ", " + num2 + ", " + num3 + ")");
//} else {
/*Ordenar de menor a mayor con .sort() que organiza los elementos (a, b) => a - b es una función que asegura 
orden numérico*/
    //let menorAMayor = [...numeros].sort((a, b) => a - b);

//Para ordenar de mayor a menor se usa b - a para invertir el orden
    //let mayorAMenor = [...numeros].sort((a, b) => b - a);

//Para identificar el numero mayor, el de en medio y el menor
    //let mayor = mayorAMenor[0];
   // let centro = mayorAMenor[1];
    //let menor = mayorAMenor[2];


    //console.log("De mayor a menor:", mayorAMenor.join(", "));
    //console.log("De menor a mayor:", menorAMayor.join(", "));
    
    // Extra: Mostrar quién es quién
    //console.log(`Mayor: ${mayor}, Centro: ${centro}, Menor: ${menor}`);
//}
// NOTA: este ejercicio lo hice pero me di cuenta que no funcionaba para consola por la funcion promt por eso realice el otro
// y este esta comentado

// ------------------------------------------- EJERCICIO PARA WEB --------------------------
function iniciarPrograma() {
    
    let num1 = Number(prompt("Ingresa el primer número:"));
    let num2 = Number(prompt("Ingresa el segundo número:"));
    let num3 = Number(prompt("Ingresa el tercer número:"));

    
    let contenedor = document.getElementById("resultado");

  
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        contenedor.innerHTML = "Por favor, solo ingresa números.";
        return;
    }

    let numeros = [num1, num2, num3];


    if (num1 === num2 && num2 === num3) {
        contenedor.innerHTML = `<p>Los números son iguales intenta con otros: ${num1}, ${num2}, ${num3}</p>`;
    } else {
        let mayorAMenor = [...numeros].sort((a, b) => b - a);
        let menorAMayor = [...numeros].sort((a, b) => a - b);

        // 4. Imprimir en el DOM (en la página web)
        contenedor.innerHTML = `
            <p><strong>Tus números de mayor a menor son:</strong> ${mayorAMenor.join(", ")}</p>
            <p><strong>Tus números de menor a mayor son:</strong> ${menorAMayor.join(", ")}</p>
        `;
    }
}