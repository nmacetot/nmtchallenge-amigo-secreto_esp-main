// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para verificar si el nombre ya existe en la lista (ignora mayúsculas/minúsculas) y lo convierte en minuscula 
function nombreYaExiste(nombre, lista) {
  var nombreMin = nombre.toLowerCase();
  for (var i = 0; i < lista.length; i++) {
    var elementoMin = lista[i].toLowerCase();

    if (elementoMin === nombreMin) {
      return true;
    }
  }

  return false;
}

// Función para agregar nombre del amigo a la lista
function agregarAmigo() {
    let inputAmigo = document.getElementById('amigo');
    let nombre = inputAmigo.value.trim(); 

    // Validar si el campo de entrada está vacío
    if (nombre === '') {
        alert('!inserte un nombre!');
    //verificar si el nombre ya existe en la lista (ignora mayúsculas/minúsculas)    
    } else if (nombreYaExiste(nombre,amigos)) {
        alert('El nombre ya está en la lista.');
    } else {
        //convertimos el nombre en minuscula antes de guardarlo
        let nombreMin = nombre.toLowerCase();
        amigos.push(nombreMin);
        inputAmigo.value = '';  // Limpiar el campo de texto
        actualizarLista();  // Actualizar la lista visual
    }
}

// Función para actualizar la lista de amigos
function actualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''
//recorre todo el array amigos y construye una lista visual en HTML "modo corto"
    amigos.forEach(amigo => {
        let li = document.createElement('li'); // crea <li>
        li.textContent = amigo; // Poner el nombre dentro de la lista
        lista.appendChild(li); // anadirlo en la lista html
    });
}

// Función para sortear un amigo aleatoriamente
function sortearAmigo() {
    // Verificar si hay amigos en la lista antes de sortear
    if (amigos.length === 0) {
        let resultadoElemento = document.getElementById('resultado');
        resultadoElemento.innerHTML = 'No hay amigos en la lista para sortear.';
    } else {
        // Generar un índice aleatorio dentro del rango de la lista
        let indiceAleatorio = Math.floor(Math.random() * amigos.length);
        let amigoSorteado = amigos.splice(indiceAleatorio, 1)[0]; // Elimina al sorteado

        // Mostrar el amigo sorteado en la interfaz
        let resultadoElemento = document.getElementById('resultado');
        resultadoElemento.innerHTML = `El amigo sorteado es: ${amigoSorteado}`;
        actualizarLista(); // Refresca la lista visual sin el sorteado 
    }
}