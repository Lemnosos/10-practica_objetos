/*
1. Crear un objeto Persona
Enunciado:
Crea un objeto persona que tenga las propiedades: nombre, edad, y ciudad. Luego, imprime cada propiedad por separado en la consola.
*/
let persona = {
    nombre: "Rafa",
    edad: 37,
    ciudad: "Vitoria"
}
console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.ciudad);

/*
2. Modificar propiedades
Enunciado:
A partir del objeto persona anterior, cambia el valor de la propiedad ciudad y añade una nueva propiedad llamada profesión. Luego, imprime el objeto actualizado en la consola.
*/
persona.ciudad = "Burgos";
persona.profesion = "Programador";
console.log(persona)

/*
3. Objeto Libro
Enunciado:
Crea un objeto llamado libro con las propiedades titulo, autor, y añoPublicacion. Añade un método llamado resumen que devuelva una cadena con un resumen del libro. Ejemplo de salida: "El libro 'Cien años de soledad' fue escrito por Gabriel García Márquez en 1967."
*/
let libro = {
    titulo: "El quijote", autor: "Miguel de Cervantes", añoPublicacion: 1605,
    resumen: function () {
        return `${this.autor} escribió '${this.titulo}' en ${this.añoPublicacion}.`
    }
}

/*
4. Array de objetos
Enunciado:
Crea un array llamado estudiantes que contenga tres objetos. Cada objeto debe representar un estudiante con las propiedades: nombre, edad, y notaFinal. Luego, recorre el array e imprime el nombre y la nota final de cada estudiante.
*/
let estudiante1 = { nombre: "Rafa", edad: 37, notaFinal: 10 };
let estudiante2 = { nombre: "Pablo", edad: 30, notaFinal: 8 };
let estudiante3 = { nombre: "Maria", edad: 25, notaFinal: 9 };
console.log(estudiante1.nombre, estudiante1.notaFinal);
console.log(estudiante2.nombre, estudiante2.notaFinal);
console.log(estudiante3.nombre, estudiante3.notaFinal);

/*
5. Método para calcular la edad
Enunciado:
Crea un objeto persona con las propiedades nombre, anioNacimiento, y un método llamado calcularEdad que devuelva la edad actual de la persona basado en el año de nacimiento.
*/
let persona2 = {
    nombre: "Rafa",
    anioNacimiento: 1988,
    calcularEdad: function () {
        let anioActual = new Date().getFullYear();
        return anioActual - this.anioNacimiento;
    }
}
console.log(`${persona2.nombre} tiene ${persona2.calcularEdad()} años.`)

/*
6. Objeto Coche
Enunciado:
Crea un objeto llamado coche con las propiedades marca, modelo, año y velocidadActual. Añade un método acelerar que incremente la velocidad actual en 10 unidades y otro método frenar que disminuya la velocidad actual en 10 unidades. Asegúrate de que la velocidad no sea negativa.
*/
let coche = {
    marca: "Toyota",
    modelo: "Corolla",
    velocidadActual: 0,
    acelerar: function () {
        this.velocidadActual += 10;
    },
    frenar: function () {
        globalThis.velocidadActual -= 10;
    }
}
console.log(`La velocidad incial del coche es ${coche.velocidadActual} km/h`);
for (let i = 0; i < 100; i++) {

    let decision = Math.random() < 0.5 ? "acelera" : "frena";
    if (decision === "acelera") {
        if (coche.velocidadActual > 40) {
            console.log("Estás en ciudad, no aceleres más");
        } else {
            coche.acelerar();
        }
    } else {
        if (coche.velocidadActual < 10) {
            console.log("No vayas mas despacio q te paras");
        } else {
            coche.frenar();
        }
    }
    console.log(`El coche ${decision}. Su velocidad actual: ${coche.velocidadActual} km/h`);

}

/*
7. Recorrer un objeto
Enunciado:
Crea un objeto producto con las propiedades nombre, precio, cantidad. Usa un ciclo for...in para imprimir todas las propiedades y sus valores.
*/
let producto = {
    nombre: "Telefono",
    precio: 50,
    cantidad: 100
}
for (key in producto) {
    console.log(`${key}: ${producto[key]}`);
}

/*
8. Contar propiedades
Enunciado:
Crea un objeto animal con al menos cinco propiedades. Luego, escribe una función que cuente y devuelva el número de propiedades que tiene el objeto.
*/
let animal = {
    nombre: "India",
    especie: "Perro",
    raza: "pastor belga Malinois",
    edad: 12,
    color: "Marrón",
    tamaño: "Grande",
    peligroso: false
}
function contarPropiedades(objeto) {
    let contador = 0;
    for (key in objeto) {
        contador++;
    }
}
console.log(`El objeto animal tiene ${contarPropiedades(animal)} propiedades.`);

/*
9. Objeto dentro de otro objeto
Enunciado:
Crea un objeto empresa que tenga las propiedades nombre y direccion. La propiedad direccion debe ser otro objeto con calle, ciudad, y codigoPostal. Luego, accede a las propiedades del objeto anidado e imprímelas.
*/

let empresa = {
    nombre: "Raticulin SA",
    direccion: {
        calle: "Calle Falsa 123",
        ciudad: "Springfield",
        codigoPostal: "12345"
    }
}
console.log(`La empresa ${empresa.nombre} tiene por direccion en ${empresa.direccion.calle}, ${empresa.direccion.ciudad}, ${empresa.direccion.codigoPostal}.`)
/*
10. Añadir métodos a objetos
Enunciado:
Crea un objeto cuentaBancaria con las propiedades titular, saldo. Añade métodos depositar y retirar que modifiquen el saldo según sea necesario. El método retirar debe asegurarse de que no se pueda retirar más dinero del que hay disponible.
*/


let cuentaBancaria = {
    titular: "Rafa",
    saldo: 10000000,
    depositar: function (cantidad) {
        this.saldo = this.saldo + cantidad;
    },
    retirar: function (cantidad) {
        this.saldo = this.saldo - cantidad;
    }
}
console.log(`El saldo inicial es ${cuentaBancaria.saldo}€`);
for (let i = 0; i < 100; i++) {

    let decision = Math.random() < 0.5 ? "meter" : "sacar";
    if (decision === "meter") {
        cuentaBancaria.depositar(100000);
    }
    else {
        cuentaBancaria.retirar(100000);
    }
    console.log(`Se va a ${decision} dinero. Su saldo actual es: ${cuentaBancaria.saldo}€`);

}