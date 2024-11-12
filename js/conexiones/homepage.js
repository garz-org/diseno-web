function calcularTiempo(fechaPublicacion) {
    const ahora = new Date();
    const fecha = new Date(fechaPublicacion);
    
    const diferenciaMs = ahora - fecha;
    const diferenciaHoras = Math.floor(diferenciaMs / (1000 * 60 * 60));
    const diferenciaDias = Math.floor(diferenciaHoras / 24);

    if (diferenciaHoras < 24) {
        return `Hace ${diferenciaHoras} horas`;
    } else if (diferenciaDias === 1) {
        return 'Hace un día';
    } else if (diferenciaDias < 7) {
        return `Hace ${diferenciaDias} días`;
    } else {
        return fecha.toLocaleDateString('es-ES', { day: '2-digit', month: 'long' });
    }
}

$(document).ready(function () {
    jQuery.ajax({
        url: 'http://localhost:8000/api/publicaciones/',
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },

        success: function (resultado) {
            console.log(resultado);
            resultado.forEach(publicacion => {
                const tiempo = calcularTiempo(publicacion.created_at);

                const postHTML = `
                    <div class="post-container">
                        <div class="post-header">
                            <div class="user-info">
                                <img src="../images/examples/pfp.png">
                                <span id="nombre">${publicacion.persona.nombre} ${publicacion.persona.apellido}</span>
                            </div>
                            <span id="Publicacion_titulo">${publicacion.titulo}</span>
                        </div>
                        <div class="post-media">
                            <img id="publicacion_media_${publicacion.id}" src="/imagenes/${publicacion.archivo}">
                        </div>
                        <div class="post-footer">
                            <div class="interactions">
                                <button id="like_${publicacion.id}">
                                    <svg ...></svg>
                                </button>
                                <button id="dislike_${publicacion.id}">
                                    <svg ...></svg>
                                </button>
                                <button id="comentar_${publicacion.id}">
                                    <svg ...></svg>
                                </button>
                            </div>
                            <div class="caption">
                                <p id="Publicacion_contenido_${publicacion.id}">${publicacion.contenido}</p>
                            </div>
                            <div class="post-info">
                                <span>${tiempo}</span>
                            </div>
                        </div>
                    </div>
                `;

                $("#middle").append(postHTML);
            });
        },
        error: function(error) {
            console.log('Error:', error);
        }
    });
});

