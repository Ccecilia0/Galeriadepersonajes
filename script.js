document.addEventListener('DOMContentLoaded', function() {
    const botonCargar = document.getElementById('cargarPersonajes');
    const galeria = document.getElementById('galeria');
    const loader = document.getElementById('loader');
    const errorDiv = document.getElementById('error');

    // Función para obtener un personaje aleatorio de la API
// Cambia temporalmente la función obtenerPersonaje para probar con JSONPlaceholder
function obtenerPersonaje() {
    return fetch('https://jsonplaceholder.typicode.com/users/1')
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar el personaje');
            }
            return response.json();
        })
        .then(data => {
            return {
                nombre: data.name,
                imagen: 'https://via.placeholder.com/150', // Imagen de placeholder
                ocupacion: data.company.catchPhrase || 'Desconocida'
            };
        });
}










    // Función para cargar 6 personajes aleatorios
function cargarPersonajes() {
    loader.style.display = 'block';
    galeria.innerHTML = '';
    errorDiv.style.display = 'none';

    Promise.all([
        obtenerPersonaje(),
        obtenerPersonaje(),
        obtenerPersonaje(),
        obtenerPersonaje(),
        obtenerPersonaje(),
        obtenerPersonaje()
    ])
    .then(personajes => {
        personajes.forEach(personaje => {
            const personajeDiv = document.createElement('div');
            personajeDiv.className = 'personaje';
            personajeDiv.innerHTML = `
                <img src="${personaje.imagen}" alt="${personaje.nombre}">
                <h3>${personaje.nombre}</h3>
                <p><strong>Ocupación:</strong> ${personaje.ocupacion}</p>
            `;
            galeria.appendChild(personajeDiv);
        });
    })
    .catch(error => {
        console.error('Error detallado:', error);
        errorDiv.textContent = `Error: ${error.message}`;
        errorDiv.style.display = 'block';
    })
    .finally(() => {
        loader.style.display = 'none';
    });
}


    // Evento para cargar personajes al hacer clic en el botón
    botonCargar.addEventListener('click', cargarPersonajes);

    // Cargar personajes al iniciar la página
    cargarPersonajes();
});
