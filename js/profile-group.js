document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('container');
    const popups = {
        friends: {
            button: document.getElementById('friends-btn'),
            popup: document.getElementById('friends')
        },
        groups: {
            button: document.getElementById('groups-btn'),
            popup: document.getElementById('groups')
        },
        events: {
            button: document.getElementById('events-btn'),
            popup: document.getElementById('events')
        }
    };

    const closeButtons = document.querySelectorAll('.close-popup-btn');

    // Abrir el popup correspondiente y cerrar los demás
    Object.keys(popups).forEach(key => {
        const { button, popup } = popups[key];

        button.addEventListener('click', () => {
            container.classList.add('blur');

            // Cerrar todos los popups y abrir solo el correspondiente
            Object.values(popups).forEach(({ popup: otherPopup }) => {
                otherPopup.style.display = 'none';
            });
            popup.style.display = 'block';
        });
    });

    // Cerrar el popup cuando se hace clic en el botón de cierre
    closeButtons.forEach(closeButton => {
        closeButton.addEventListener('click', () => {
            container.classList.remove('blur');
            Object.values(popups).forEach(({ popup }) => {
                popup.style.display = 'none';
            });
        });
    });
});
