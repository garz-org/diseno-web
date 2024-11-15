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
    const posts = document.querySelectorAll('.post-container');

    posts.forEach(post => {
        const likeButton = post.querySelector('#like');
        const dislikeButton = post.querySelector('#dislike');

        likeButton.addEventListener('click', () => {
            likeButton.querySelector('svg').classList.toggle('filled');
            dislikeButton.querySelector('svg').classList.remove('filled');
        });

        dislikeButton.addEventListener('click', () => {
            dislikeButton.querySelector('svg').classList.toggle('filled');
            likeButton.querySelector('svg').classList.remove('filled');
        });
    }); 
});