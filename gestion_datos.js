
// ---------- TASK 1 ----------
// Creación del objeto de productos mediante prompt

let productos = [];

alert("Vamos a registrar 3 productos");

for (let i = 0; i < 3; i++) {

    let id = Number(prompt("Ingrese el ID del producto:"));
    let nombre = prompt("Ingrese el nombre del producto:");
    let precio = Number(prompt("Ingrese el precio del producto:"));

    let producto = { id, nombre, precio };

    productos.push(producto);
}

// Función para validar productos
function validarProducto(producto) {
    if (
        producto.id === undefined ||
        producto.nombre === undefined ||
        producto.precio === undefined
    ) {
        return false;
    }

    if (typeof producto.id !== "number") return false;
    if (typeof producto.nombre !== "string") return false;
    if (typeof producto.precio !== "number") return false;

    return true;
}

// ---------- TASK 2 ----------
// Uso de Set

alert("Ahora trabajaremos con un SET de números");

let numerosIngresados = prompt(
    "Escriba varios números separados por coma (ej: 1,2,2,3,4,4,5)"
);

let arreglo = numerosIngresados.split(",").map(Number);

let numeros = new Set(arreglo);

alert("Set creado sin duplicados: " + Array.from(numeros));

let nuevoNumero = Number(prompt("Ingrese un número para agregar al Set:"));
numeros.add(nuevoNumero);

alert("Set actualizado: " + Array.from(numeros));

let verificar = Number(prompt("Ingrese un número para verificar si existe:"));

alert(
    numeros.has(verificar)
        ? "El número sí existe en el Set"
        : "El número NO existe en el Set"
);

let eliminar = Number(prompt("Ingrese un número para eliminar del Set:"));
numeros.delete(eliminar);

alert("Set final: " + Array.from(numeros));

// ---------- TASK 3 ----------
// Creación de un Map

alert("Ahora vamos a crear un MAP de categorías");

let categorias = new Map();

for (let producto of productos) {
    let categoria = prompt(
        `Ingrese la categoría para el producto ${producto.nombre}:`
    );

    categorias.set(categoria, producto.nombre);
}

// ---------- TASK 4 ----------
// Iteración sobre estructuras

let resultado = "PRODUCTOS REGISTRADOS:\n";

for (let producto of productos) {
    for (let propiedad in producto) {
        resultado += `${propiedad}: ${producto[propiedad]} | `;
    }
    resultado += "\n";
}

alert(resultado);

// Recorrer Set
let textoSet = "NÚMEROS ÚNICOS DEL SET:\n";

for (let numero of numeros) {
    textoSet += numero + "\n";
}

alert(textoSet);

// Recorrer Map
let textoMap = "CATEGORÍAS REGISTRADAS:\n";

categorias.forEach((valor, clave) => {
    textoMap += `Categoría: ${clave} - Producto: ${valor}\n`;
});

alert(textoMap);

// ---------- TASK 5 ----------
// Validaciones finales

let validacionTexto = "VALIDACIÓN DE PRODUCTOS:\n";

productos.forEach((producto) => {
    let esValido = validarProducto(producto);

    validacionTexto += `Producto ${producto.nombre}: ${
        esValido ? "VÁLIDO" : "INVÁLIDO"
    }\n`;
});

alert(validacionTexto);

// Resumen final usando métodos de objetos

let resumen = "RESUMEN FINAL:\n";

productos.forEach((producto) => {
    resumen += "\nProducto: " + producto.nombre + "\n";
    resumen += "Keys: " + Object.keys(producto) + "\n";
    resumen += "Values: " + Object.values(producto) + "\n";
    resumen += "Entries: " + Object.entries(producto) + "\n";
});

alert(resumen);

alert("Proceso finalizado correctamente 😄");
