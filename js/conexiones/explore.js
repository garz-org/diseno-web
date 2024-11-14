$(document).ready(function () {
    jQuery.ajax({
        url: apiPostsUrl + 'publicaciones/',
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },

        success: function (resultado) {
            resultado.reverse();
            resultado.forEach(publicacion => {
                const extension = publicacion.archivo.split('.').pop().toLowerCase();
                const isVideo = ['mp4', 'webm', 'ogg'].includes(extension);
                const num = Math.floor(Math.random() * 4) + 1;
                const mediaSrc = isVideo ? `../../api-posts/public/imagenes/video/video${num}.png` : `../../api-posts/public/imagenes/${publicacion.archivo}`;

                let postHTML = `
                    <div class="post">
                        <a href="../pages/recipe.html?idP=${publicacion.id}&idU=${publicacion.persona_id}">
                            <img id="media_Publicacion" src="${mediaSrc}" alt="Publicación de ${publicacion.titulo}">
                        </a>
                    </div>
                `;
                $(".posts").append(postHTML);
            });
        },
        error: function (error) {
            console.log('Error:', error);
        }
    });
});