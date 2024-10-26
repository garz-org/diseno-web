const postTypes = document.getElementById('post-types');
const typesBtn = document.getElementById('types-btn');

typesBtn.addEventListener('click', function() {
    postTypes.classList.toggle('hide');
});