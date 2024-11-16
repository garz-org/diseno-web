function calcularTiempo(fechaPublicacion) {
    const fecha = new Date(fechaPublicacion);
    return fecha.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function copiarAlClipboard(id) {
    const texto = document.getElementById(`textoACopiar_${id}`).value;

    navigator.clipboard.writeText(texto).then(() => {
        alert("Enlace copiado al portapapeles");
    }).catch(err => {
        console.error("Error al copiar: ", err);
    });
}


$(document).ready(function () {
    esperar(1000).then(function () {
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
                    const tiempo = calcularTiempo(publicacion.created_at);

                    let postHTML = `
                    <div class="post-container">
                        <div class="post-header">
                `
                    if (publicacion.persona.id == personaID) {
                        postHTML += `
                        <a href="my-profile.html?id=${publicacion.persona.id}">
                            <div class="user-info">
                    `
                    } else {
                        postHTML += `
                        <a href="profile.html?id=${publicacion.persona.id}">
                            <div class="user-info">
                    `
                    }

                    if (!publicacion.persona.foto) {
                        postHTML += `<img id="foto_Persona" src="../images/examples/pfp.png" alt="${publicacion.persona.nombre}">`
                    } else {
                        postHTML += `<img id="foto_Persona" src="${perfilImagenes}${publicacion.persona.foto}">`
                    }

                    postHTML += `         
                                    <span id="nombre">${publicacion.persona.nombre} ${publicacion.persona.apellido}</span>
                                </div>
                            </a>
                            <span id="Publicacion_titulo">${publicacion.titulo}</span>
                        </div>
                `;

                    const extension = publicacion.archivo.split('.').pop().toLowerCase();

                    if (['mp4', 'webm', 'ogg'].includes(extension)) {
                        postHTML += `
                        <div class="post-media">
                            <video id="publicacion_media_${publicacion.id}" controls width="100%">
                                <source src="${postImagenes}/${publicacion.archivo}" type="video/${extension}">
                                Tu navegador no soporta el video.
                            </video>
                        </div>
                    `;
                    } else if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(extension)) {
                        postHTML += `
                        <div class="post-media">
                            <img id="publicacion_media_${publicacion.id}" src="${postImagenes}/${publicacion.archivo}">
                        </div>
                    `;
                    }

                    if (publicacion.tipo === "Review") {
                        postHTML += `
                        <div class="location">
                            <p><strong id="ubicacion_Review">Ubicación: ${publicacion.review.ubicacion}</strong></p>
                        </div>

                        <div class="caption">
                            <p id="descripcion">
                                ${publicacion.contenido}
                            </p>
                        </div>

                        <div class="rating">
                            ${[...Array(5)].map((_, i) => `
                                <span ${i < publicacion.review.estrellas ? '' : 'style="color: #ccc;"'}>&#9733;</span>
                            `).join('')}
                            <span>(${publicacion.estrellas} de 5)</span>
                        </div>
                    `;
                    } else {
                        postHTML += `
                        <div class="caption">
                            <p id="Publicacion_contenido_${publicacion.id}">${publicacion.contenido}</p>
                        </div>
                    `;
                    }

                    postHTML += `
                    <div class="post-footer">
                        <div class="interactions">
                            <button class="like" id="like_${publicacion.id}">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                    width="24px" color="#423E37">
                                    <path
                                        d="M720-120H320v-520l280-280 50 50q7 7 11.5 19t4.5 23v14l-44 174h218q32 0 56 24t24 56v80q0 7-1.5 15t-4.5 15L794-168q-9 20-30 34t-44 14ZM240-640v520H80v-520h160Z" />
                                </svg>
                            </button>

                            <button id="dislike">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                    width="24px" fill="#423E37">
                                    <path
                                        d="M240-840h400v520L360-40l-50-50q-7-7-11.5-19t-4.5-23v-14l44-174H120q-32 0-56-24t-24-56v-80q0-7 1.5-15t4.5-15l120-282q9-20 30-34t44-14Zm480 520v-520h160v520H720Z" />
                                </svg>
                            </button>

                            <a href="../pages/recipe.html?idP=${publicacion.id}&idU=${publicacion.persona.id}">
                                <button id="comentar">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                        width="24px" fill="#5f6368">
                                        <path
                                            d="M280-240q-17 0-28.5-11.5T240-280v-80h520v-360h80q17 0 28.5 11.5T880-680v600L720-240H280ZM80-280v-560q0-17 11.5-28.5T120-880h520q17 0 28.5 11.5T680-840v360q0 17-11.5 28.5T640-440H240L80-280Z" />
                                    </svg>
                                </button>
                            </a>

                            <input type="hidden" id="textoACopiar_${publicacion.id}" value="${frontEndUrl}pages/recipe.html?idP=${publicacion.id}&idU=${publicacion.persona.id}" readonly>
                            <button id="compartir" onclick="copiarAlClipboard('${publicacion.id}')">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                    width="24px" fill="#5f6368">
                                    <path
                                        d="M680-80q-50 0-85-35t-35-85q0-6 3-28L282-392q-16 15-37 23.5t-45 8.5q-50 0-85-35t-35-85q0-50 35-85t85-35q24 0 45 8.5t37 23.5l281-164q-2-7-2.5-13.5T560-760q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35q-24 0-45-8.5T598-672L317-508q2 7 2.5 13.5t.5 14.5q0 8-.5 14.5T317-452l281 164q16-15 37-23.5t45-8.5q50 0 85 35t35 85q0 50-35 85t-85 35Z" />
                                </svg>
                            </button>
                        </div>
                        <div class="post-info">
                            <span data-section="posts" data-value="see-comment">Ver comentarios</span>
                            <br>
                            <span>${tiempo}</span>
                        </div>
                    </div>
                </div>
                `;
                    $(".middle").append(postHTML);
                });
            },
            error: function (error) {
                console.log('Error:', error);
            }
        });

        jQuery.ajax({
            url: apiGruposUrl + 'personaGrupos/personas/' + personaID,
            type: 'GET',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },

            success: function (resultado) {
                if (resultado.personaGrupo && Array.isArray(resultado.personaGrupo)) {
                    resultado.personaGrupo.reverse();
                    resultado.personaGrupo.forEach(item => {
                        let grupo = item.grupo;
                        let groupsHTML = `
                            <div class="group">
                                <a href="../pages/my-group.html?gID=${grupo.id}">
                                    <div class="group-info">
                                        <img id="Grupo_foto" src="../images/examples/pfp.png" alt="${grupo.nombre}">
                                        <span id="Grupo_nombre">${grupo.nombre}</span>
                                    </div>
                                </a>
                            </div>
                        `;
                        $(".groups-section").append(groupsHTML);
                    });
                } else {
                    console.log('No se encontró un arreglo de grupos:', resultado);
                }
            },

            error: function (error) {
                console.log('Error:', error);
            }
        });
    });
});
