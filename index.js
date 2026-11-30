
const expediente = {
    id: 12,
    nombre: "Mateo",
    fecha_nac : "2005-12-08",
    aprobado : false
}
expediente.aprobado = true;
console.log(`El expediente ${expediente.id} pertenece a ${expediente.nombre} estado ${expediente.aprobado}`);

const listaExpedientes = [
{id: 20, nombre: "Mayerly", aprobado: true},
{id: 21, nombre: "Jesus", aprobado: true},
{id: 22, nombre: "Samuel", aprobado: false},
{id: 23, nombre: "Jessica", aprobado: false}

];
const pendientes = listaExpedientes.filter(item => item.aprobado === false);
const cantidadPendientes = pendientes.length;

console.log(`Hay ${cantidadPendientes} expedientes pendientes:`);
console.log(pendientes);

const nombresPendientes = pendientes.map(item => item.nombre);

console.log(nombresPendientes); 