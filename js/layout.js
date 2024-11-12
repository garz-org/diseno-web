document.addEventListener('DOMContentLoaded', () => {
    const searchBar = document.getElementById('search-bar');
    const searchBTN = document.getElementById('search');
    const closeSearchBTN = document.getElementById('close-search-btn');

    searchBTN.addEventListener('click', () => {
        searchBar.style.display = 'block';
    });

    closeSearchBTN.addEventListener('click', () => {
        searchBar.style.display = 'none';
    });

    //LIKES
    const likeButton = document.getElementById('like');
    const dislikeButton = document.getElementById('dislike');

    likeButton.addEventListener('click', () => {
        likeButton.querySelector('svg').classList.toggle('filled'); // Activa o desactiva el "like"
        dislikeButton.querySelector('svg').classList.remove('filled'); // Asegura que "dislike" esté desactivado
    });

    dislikeButton.addEventListener('click', () => {
        dislikeButton.querySelector('svg').classList.toggle('filled'); // Activa o desactiva el "dislike"
        likeButton.querySelector('svg').classList.remove('filled'); // Asegura que "like" esté desactivado
    });

});