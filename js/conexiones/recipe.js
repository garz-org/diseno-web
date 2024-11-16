$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const idU = urlParams.get('idU');
    const idP = urlParams.get('idP');

    async function cargarDatos() {
        try {
            await obtenerPersona(idU);
            await obtenerPublicacion(idP);
        } catch (error) {
            console.log('Error:', error);
        }
    }

    function obtenerPersona(idU) {
        return new Promise((resolve, reject) => {
            jQuery.ajax({
                url: apiUsuariosUrl + 'personas/' + idU,
                type: 'GET',
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                },
                success: function (data) {
                    const persona = data.persona;
                    let userHTML = `
                        <div class="user-info">
                        `
                    if (!persona.foto) {
                        userHTML += `
                            <div class="photo">
                                <img src="../images/examples/pfp.png" id="foto_Persona" alt="Foto de perfil" class="user-profile-img">
                            </div>
                        `
                    } else {
                        userHTML += `
                            <img src="${perfilImagenes}${persona.foto}" id="foto_Persona" alt="Foto de perfil" class="user-profile-img">
                        `
                    }
                    userHTML += `
                            <div class="user-name">
                                <strong>${persona.nombre} ${persona.apellido}</strong>
                            </div>
                        </div>
                        `;
                    $(".post-container").append(userHTML);
                    resolve();
                },
                error: function (error) {
                    reject(error);
                }
            });
        });
    }

    function obtenerPublicacion(idP) {
        return new Promise((resolve, reject) => {
            jQuery.ajax({
                url: apiPostsUrl + 'publicaciones/' + idP,
                type: 'GET',
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                },
                success: function (data) {
                    const publicacion = data.publicacion;
                    const extension = publicacion.archivo.split('.').pop().toLowerCase();
                    let postHTML = `
                    <span id="Publicacion_titulo">${publicacion.titulo}</span>
                    `;

                    if (['mp4', 'webm', 'ogg'].includes(extension)) {
                        postHTML += `
                            <div class="post-image">
                                <video id="publicacion_media_${publicacion.id}" controls width="100%">
                                    <source src="${postImagenes}${publicacion.archivo}" type="video/${extension}">
                                    Tu navegador no soporta el video.
                                </video>
                            </div>
                        `;
                    } else if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(extension)) {
                        postHTML += `
                            <div class="post-image">
                                <img id="publicacion_media_${publicacion.id}" src="${postImagenes}${publicacion.archivo}">
                            </div>
                        `;
                    }

                    postHTML += `
                        <div>
                            <p id="descripcion">${publicacion.contenido}</p>
                        </div>

                        <div class="comments-section">
                            <div class="comment">
                                <strong>María López</strong>
                                <p>¡Qué increíbles panqueques!</p>
                            </div>
                            <div class="comment">
                                <strong>Carlos García</strong>
                                <p>¡Me encantaron!</p>
                            </div>

                            <div class="add-comment">
                                <input type="text" placeholder="Añadir un comentario..." id="comment-input">
                                <button type="button">Comentar</button>
                            </div>
                        </div>
                    `;

                    $(".post-container").append(postHTML);
                    resolve();
                },
                error: function (error) {
                    reject(error);
                }
            });
        });
    }

    cargarDatos();
});