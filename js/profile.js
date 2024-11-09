document.addEventListener('DOMContentLoaded', () => {
    const friendsBTN = document.getElementById('numero-amigos');
    const friends = document.getElementById('friends');
    const container = document.getElementById('container');  // Añadir la selección del contenedor

    friendsBTN.addEventListener('click', () => {
        // Mostrar el div de amigos
        friends.style.display = 'block';
        
        // Añadir la clase de desenfoque
        container.classList.add('blur');
    });
});
