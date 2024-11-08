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

});