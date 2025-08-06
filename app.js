// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.
let nombre = '';
let lista_Amigos = [];

// Función para agregar un amigo
function agregarAmigo() {
    nombre = document.getElementById('amigo').value.trim();

    if (nombre === '') {
        alert('Agrega un Nombre');
        return;
    } else if (/\d/.test(nombre)) {
        alert('El nombre no debe contener números');
        return; 
    }else{
        lista_Amigos.push(nombre);
        listaAmigos();
        LimpiarInput();
    }

console.log('Nombre agregado:', nombre);
console.log(lista_Amigos.length);    

}

// Función para limpiar el input
function LimpiarInput() {
    document.getElementById('amigo').value = '';
}

// Función para mostrar la lista de amigos en la página
function listaAmigos(){
    let listaDeAmigos = document.querySelector('#listaAmigos');
    listaDeAmigos.innerHTML = '';
        
    for(let i = 0; i < lista_Amigos.length; i++){
        let nombres = document.createElement('li');
        nombres.textContent += `${lista_Amigos[i]}`;
        listaDeAmigos.appendChild(nombres);  
    }
}

// Función para cambiar el contenido de un elemento HTML
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = (texto);
    return;
}

// Función para sortear un amigo
function sortearAmigo() {
    if (lista_Amigos.length < 1) {
        asignarTextoElemento('#resultado', '¡Ya se sortearon todos los nombres!');
        return;
    }

    let sorteo = Math.floor(Math.random() * lista_Amigos.length);
    let nombreSorteado = lista_Amigos[sorteo];

    // Eliminamos el nombre sorteado de la lista actual
    lista_Amigos.splice(sorteo, 1);

    // Si necesitas mostrarlo también en la lista, usa el nombre directamente
    asignarTextoElemento('ul', `${nombreSorteado} ha sido seleccionado!`);
}

// Función para reiniciar todo
function reiniciar(){
    lista_Amigos = [];
    LimpiarInput();
    listaAmigos()
    return;
}