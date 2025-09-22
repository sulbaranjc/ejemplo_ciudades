  // Seleccionamos el boton y el parrafo
    const boton = document.getElementById('boton');
    const bienvenido = document.getElementById('bienvenido');
    const agregarCiudadBtn = document.getElementById('agregarCiudadBtn');
    const listaDeCiudades = document.querySelector('#lista-de-ciudades ul');

    // Agregamos un evento al boton para agregar una ciudad a la lista
    agregarCiudadBtn.addEventListener('click', () => {
      const nuevaCiudad = prompt('Ingrese el nombre de la ciudad:');
      if (nuevaCiudad) {
        const li = document.createElement('li');
        li.textContent = nuevaCiudad;
        listaDeCiudades.appendChild(li);
      }
    });

    // Agregamos un evento al boton para cambiar el texto del parrafo
    boton.addEventListener('click', () => {
      bienvenido.textContent = 'El texto ha sido cambiado!';
      bienvenido.style.color = 'red';
      bienvenido.style.fontSize = '1.5em';
      bienvenido.style.fontWeight = 'bold';
      // boton.style.display = 'none'; // Oculta el boton despues de hacer clic
      //cambia el texto del boton
      boton.textContent = '¡Has hecho clic!';
    });
