// Función constructora de la veterinaria
function Veterinaria(nombre, especie, edad){
    this.nombre = nombre
    this.especie = especie
    this.edad = edad

    // Mostrar en consola los pacientes registrados
    this.animal = function(){
        console.log(`El animal ${this.nombre}, de especie: ${this.especie}, de edad: ${this.edad} a sido registrado`)
    }

}

// Registro de los pacientes
const pacientes = []

// Uso del while para agregar solamente 3 pacientes.
while (pacientes.length < 3){
    const nombre = prompt("Ingrese el nombre del animal: ")
    const especie = prompt("Ingrese la especie de animal: ")
    const edad = parseInt(prompt("Ingrese la edad del animal: "))

    const registro = new Veterinaria(nombre, especie, edad)

    // Agrego los registros al array (pacientes)
    pacientes.push(registro)
}

// Recorrer con forEach el array para que se ejecute sobre cada elemento (animal)
pacientes.forEach(p => p.animal())

// ---Extra---
// Muestro los pacientes en consola en forma de tabla
console.table(pacientes)
