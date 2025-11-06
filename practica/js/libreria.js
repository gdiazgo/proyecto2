// Array con los datos de los libros (simulando el JSON)
const libros = [
    {
        "titulo": "Loba negra",
        "autor": "Juan Gómez Jurado",
        "precio": 19.85,
        "imagen": "./img/lobanegra.jpg"
    },
    {
        "titulo": "Cocina día a día",
        "autor": "Karlos Arguiñano",
        "precio": 19.85,
        "imagen": "./img/cocina.jpg"
    },
    {
        "titulo": "El poder del ahora",
        "autor": "Eckhart Tolle",
        "precio": 19.85,
        "imagen": "./img/poderahora.jpg"
    },
    {
        "titulo": "Sidi",
        "autor": "Arturo Pérez Reverte",
        "precio": 19.85,
        "imagen": "./img/sidi.jpg"
    },
    {
        "titulo": "Come comida real",
        "autor": "Carlos Ríos",
        "precio": 19.85,
        "imagen": "./img/comecomida.jpg"
    },
    {
        "titulo": "Reina roja",
        "autor": "Juan Gómez Jurado",
        "precio": 19.85,
        "imagen": "./img/reinaroja.jpg"
    }
];

// Función para crear el HTML de un libro
function crearLibroHTML(libro) {
    return `
        <div class="libro">
            <img src="${libro.imagen}" alt="${libro.titulo}">
            <h2>${libro.titulo}</h2>
            <p class="autor">${libro.autor}</p>
            <p class="precio">${libro.precio.toFixed(2)}€</p>
            <button>Comprar</button>
        </div>
    `;
}

// Función para mostrar todos los libros
function mostrarLibros() {
    const seccionDestacados = document.getElementById('destacados');
    
    // Crear el título
    let html = '<h1>Destacados</h1>';
    
    // Añadir cada libro
    libros.forEach(libro => {
        html += crearLibroHTML(libro);
    });
    
    // Insertar el HTML en la sección
    seccionDestacados.innerHTML = html;
}

// Cargar los libros cuando se cargue la página
window.addEventListener('DOMContentLoaded', mostrarLibros);