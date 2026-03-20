/**
 * search.js - Lógica de búsqueda para el sitio "Where Next?"
 * Permite buscar destinos por nombre y redirigir al usuario.
 */

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    // Mapa de destinos y sus URLs correspondientes
    const destinos = {
        'inicio': 'index.html',
        'home': 'index.html',
        'destinos': 'destinos.html',
        'lugares': 'destinos.html',
        'japón': 'japon.html',
        'japon': 'japon.html',
        'italia': 'italia.html',
        'suiza': 'suiza.html',
        'colombia': 'colombia.html'
    };

    const performSearch = () => {
        const query = searchInput.value.toLowerCase().trim();
        
        if (destinos[query]) {
            window.location.href = destinos[query];
        } else {
            // Si no hay coincidencia exacta, buscar si el query está contenido en alguna clave
            const found = Object.keys(destinos).find(key => key.includes(query));
            if (found && query.length > 2) {
                window.location.href = destinos[found];
            } else {
                alert('Lo sentimos, no pudimos encontrar el destino: ' + query);
            }
        }
    };

    // Escuchar el clic en el botón
    searchBtn.addEventListener('click', performSearch);

    // Escuchar la tecla Enter en el input
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});
