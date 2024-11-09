document.addEventListener('DOMContentLoaded', () => {
    const friendsBTN = document.getElementById('numero-amigos');
    const friends = document.getElementById('friends');
    const container = document.getElementById('container');

    friendsBTN.addEventListener('click', () => {
        friends.style.display = 'block';
        
        container.classList.add('blur');
    });
});
