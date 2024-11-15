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
        },
        members: {
            button: document.getElementById('members-btn'),
            popup: document.getElementById('members')
        }
    };

    const closeButtons = document.querySelectorAll('.close-popup-btn');

    Object.keys(popups).forEach(key => {
        const { button, popup } = popups[key];

        if (button) {
            button.addEventListener('click', () => {
                container.classList.add('blur');

                Object.values(popups).forEach(({ popup: otherPopup }) => {
                    if (otherPopup) {
                        otherPopup.style.display = 'none';
                    }
                });
                popup.style.display = 'block';
            });
        }
    });

    closeButtons.forEach(closeButton => {
        closeButton.addEventListener('click', () => {
            container.classList.remove('blur');
            Object.values(popups).forEach(({ popup }) => {
                if (popup) {
                    popup.style.display = 'none';
                }
            });
        });
    });
});
