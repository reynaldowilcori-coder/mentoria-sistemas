const productos =[
    {nombre: "teclado", precio: 200, stock: 15},
    {nombre: "mouse", precio: 150, stock: 30},
    {nombre: "monitor", precio: 700, stock: 20}
];
console.log(productos[0].nombre);
console.log(productos[1].precio);

for (let producto of productos){
    console.log(producto.nombre);
}

const precioProducto = productos.map(item => item.precio);
console.log(precioProducto); 

const productosCaros = productos.filter(item => item.precio > 180);

console.log(productosCaros);

const productoEncontrado = productos.find(item => item.nombre === "mouse");

console.log(productoEncontrado);

const productoStock = productos.filter(item => item.stock > 15);
console.log(productoStock);

const productoBuscado = productos.find(item => item.nombre === "monitor");
console.log(productoBuscado);

const nombreProducto = productos.map(item => item.nombre.toUpperCase());
console.log(nombreProducto); 

const nombreYstock = productoStock.map(item => item.nombre);
console.log (nombreYstock)

// Encadenamiento de metodos (otra manera de resolver)

const nombreStock = productos.filter(item => item.stock > 15).map(item => item.nombre);