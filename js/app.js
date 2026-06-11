//Eventos principales
console.log("Bienvenidos a TechEvents CR")



const nombreEvento = "React Summit Alajuela" //string
const cuposTotales = 50 // number
const activo = true //boolean
let organizacion = null //nulo
let observacion // undefined

let cuposDisponibles = 35
cuposDisponibles--
 
console.log(cuposDisponibles)

console.log(typeof nombreEvento)
console.log(typeof cuposDisponibles)
console.log(typeof activo)
console.log(typeof observacion)

console.log(
    `El evento ${nombreEvento} tiene ${cuposDisponibles} cupos disponibles.`
)

console.log("Operadores matematicos:")
 

let inscritos = 15
cuposDisponibles = cuposTotales - inscritos

console.log("Operadores de comparacion:")
console.log(cuposDisponibles > 0)
console.log(cuposDisponibles ===35 )
console.log(cuposDisponibles <= 10 )  

 
console.log("Operadores de logicos:")
if (cuposDisponibles > 0 && activo){
    console.log("El evento permite inscripcion")
}
if (modalidad === "Virtual" || modalidad === "Hibrida"){
    console.log("Condicion simple")
}
console.log("Condicion Simple")
if (cuposDisponibles > 0) {
    console.log("Inscripcion Disponible")
}

console.log("Condicion doble")
if (cuposDisponibles > 0){
    console.log("Inscripcion disponible")
} else {
    console.log( "Evento lleno")
}

console.log("condiciones Multiples")
if(cuposDisponibles > 10) {
    console.log("Disponible")
} else if (cuposDisponibles > 0) {
    console.log("Pocos cupos")
} else {
    console.log("Evento lleno")
} 

const modalidad = "Presencial"


//console.log("Objetos")
const evento = {
    id: 1,
    nombre : "React Summit Alajuela",
    categoria: "Desarrollo Web",
    modalidad: "Presencial",
    cuposTotales: 50,
    inscritos: 15,
    activo: true
};

//console.log(evento.nombre)
//console.log(evento.categoria)

//console.log("Arreglos")
const eventos = [
    {
        id: 1,
        nombre : "React Summit Alajuela",
        categoria: "Desarrollo Web",
        modalidad: "Presencial",
        cuposTotales: 50,
        inscritos: 15,
        activo: true
    },
    {
        id: 2,
        nombre : "Foro de Inteligencia Artificial Aplicada",
        categoria: "Inteligencia Artificial",
        modalidad: "Hibrida",
        cuposTotales: 50,
        inscritos: 42,
        activo: true
    },
    {
        id: 3,
        nombre : "Introduccion a la Ciberseguridad",
        categoria: "Ciberseguridad",
        modalidad: "Presencial",
        cuposTotales: 25,
        inscritos: 25,
        activo: true
    },
    {
id: 4,
nombre: "Bootcamp de Desarrollo Móvil con Flutter",
categoria: "Desarrollo Móvil",
modalidad: "Virtual",
cuposTotales: 80,
Carrera: "Ingeniería del Software – Sede Central",
Curso: "Programación Ambiente Web I",
inscritos: 35,
activo: true
},
{
id: 5,
nombre: "Cloud Computing Essentials",
categoria: "Computación en la Nube",
modalidad: "Hibrida",
cuposTotales: 40,
inscritos: 38,
activo: false
}


]

let disponibles=0
let llenos=0
let Act=0
let Inact=0
let may=0;
let mayorD=0;
let arr=[]
let arr2=[]

for( const evento of eventos){
console.log("Evento : "+evento.nombre)
console.log("Categoría : "+evento.categoria)
console.log("Modalidad : "+evento.modalidad)
console.log("Cupos Totales : "+evento.cuposTotales)
console.log("Inscritos : "+evento.inscritos)
console.log(`Cupos Disponibles ${evento.cuposTotales-evento.inscritos}`)
console.log(evento.activo?"Activo: Si":"Activo: No")
console.log((evento.cuposTotales-evento.inscritos)>10?"Estado: Disponible":(evento.cuposTotales-evento.inscritos)>1 
&& (evento.cuposTotales-evento.inscritos)<11?"Estado: Pocos Cupos":"Estado: Evento Lleno")
   console.log("=============================================================")
   evento.cuposTotales-evento.inscritos>1?disponibles++:disponibles+0
    evento.cuposTotales-evento.inscritos<=0?llenos++:llenos+0
    evento.activo?Act++:Act+0
    evento.activo==false?Inact++:Inact+0

    if(evento.modalidad=="Virtual" || evento.modalidad=="Hibrida"){
        arr.push(evento)
    }
  if(evento.activo && (evento.cuposTotales - evento.inscritos) > 1){
    arr2.push(evento)
}
}

console.log("=============================================================")
console.log("ESTADÍSTICAS GENERALES")
console.log("=============================================================")


for(let i=0;i<eventos.length;i++){
if(eventos[i].cuposTotales-eventos[i].inscritos>mayorD){
    mayorD=eventos[i].cuposTotales-eventos[i].inscritos
    may=i
}

}

console.log("Eventos con cupos disponibles: "+disponibles)
console.log("Eventos Llenos: "+llenos)
console.log("Eventos Activos: "+Act)
console.log("Eventos Inactivos: "+Inact)
console.log("=============================================================")
console.log("EVENTOS CON MAYOR DISPONIBILIDAD")   

console.log("Nombre: "+eventos[may].nombre)
console.log("Categoría: "+eventos[may].categoria)
console.log("Modalidad: "+eventos[may].modalidad)
console.log("Cupos disponibles: "+(eventos[may].cuposTotales-eventos[may].inscritos))

console.log("=============================================================")
console.log("EVENTOS CON PARTICIPACIÓN REMOTA\n"+"(Virtual o Híbrida)")   
console.log("=============================================================")
console.log()
 for(let i of arr){
console.log("nombre: "+i.nombre) 
console.log("Modalidad: "+i.modalidad)
}
console.log("=============================================================")
console.log("EVENTOS ACTIVOS CON CUPOS DISPONIBLES")   
console.log("=============================================================")

for(let i of arr2){
console.log("-"+i.nombre) 
console.log("Cupos Disponibles: "+(i.cuposTotales-i.inscritos))
}

    
