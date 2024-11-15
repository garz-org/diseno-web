$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    jQuery.ajax({
        url: apiUsuariosUrl + 'personas/' + id,
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },

        success: function (data) {
            const persona = data.persona;
            let userHTML = `
                <div class="profile-header">
                `
            if (!persona.foto) {
                userHTML += `
                <div class="photo">
                    <img id="foto_Persona" src="../images/examples/pfp.png" alt="${persona.nombre}">
                </div>
                `
            } else {
                userHTML += `
                <img id="foto_Persona" src="${perfilImagenes}${persona.foto}">
                `
            }
            userHTML += `
                    <div class="info">

                        <div class="user">
                        `
            if (persona.apellido != null) {
                userHTML += `
                            <span id="nombre_Persona">${persona.nombre} ${persona.apellido}</span>
                            `
            } else {
                userHTML += `
                            <span id="nombre_Persona">${persona.nombre}</span>
                            `
            }

            userHTML += `
                            <a href="../pages/edit-profile.html?id=${persona.id}">
                                <button id="edit-profile-btn" data-section="profile" data-value="edit-profile">Editar
                                    perfil</button>
                            </a>
                            <button id="logout-btn" data-section="profile" data-value="logout">Cerrar Sesion</button>
                        </div>
                        <div class="numbers">
                            <div>
                            <span id = "numero-posts" ></span>
                            `

            jQuery.ajax({
                url: apiPostsUrl + 'publicaciones/contar/' + id,
                type: 'GET',
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                },
                success: function (num) {
                    $('#numero-posts').text(num.cantidad);
                    if (parseInt(num.cantidad) === 1) {
                        $('#publicacionesName').text("Publicación");
                    } else {
                        $('#publicacionesName').text("Publicaciones");
                    }
                },
                error: function (error) {
                    console.error('Error:', error);
                }
            });

            userHTML += `
                    <span data-section="profile" data-value="posts">Publicaciones</span>
                            </div>
                            <div>
                                <span id="numero-amigos">#</span>
                                <button id="friends-btn" data-section="profile" data-value="friends">Amigos</button>
                            </div>
                            <div>
                                <span id="numero-grupos">#</span>
                                <button id="groups-btn" data-section="profile" data-value="groups">Grupos</button>
                            </div>
                            <div>
                                <span id="numero-eventos">#</span>

                                <button id="events-btn" data-section="profile" data-value="events">Eventos</button>

                            </div>
                        </div >

                <div class="biografia_Persona"> ${persona.biografia} </div>
                    </div >
                </div >
                `;

            $(".profile-container").append(userHTML);

            const script = document.createElement('script');
            script.src = '../js/logout.js';
            document.body.appendChild(script);
        },
        error: function (error) {
            console.log('Error:', error);
        }
    });



    jQuery.ajax({
        url: apiPostsUrl + 'publicaciones/personas/' + id,
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },

        success: function (data) {
            console.log(data);
            const publicaciones = data.publicacion || [];
            publicaciones.reverse();
            if (publicaciones.length === 0) {
                $('#posts-container').html('<p>No hay publicaciones disponibles para este usuario.</p>');
            } else {
                let postsHTML = `
                <div class="posts-container">
                    <div class="posts">
                        `;
                publicaciones.forEach(function (publicacion) {
                    const extension = publicacion.archivo.split('.').pop().toLowerCase();
                    const isVideo = ['mp4', 'webm', 'ogg'].includes(extension);
                    const num = Math.floor(Math.random() * 4) + 1;
                    const mediaSrc = isVideo ? `${postImagenes}video/video${num}.png` : `${postImagenes}${publicacion.archivo}`;

                    postsHTML += `
                        <div class="post">
                            <a href="../pages/recipe.html?idP=${publicacion.id}&idU=${publicacion.persona_id}">
                                <img id="media_Publicacion" src="${mediaSrc}" alt="Imagen de publicación">
                            </a>
                        </div>
                        `;
                });

                postsHTML += `
                    </div>
                </div >
                `
                $('.profile-container').html(postsHTML);
            }
        },
        error: function (error) {
            console.log('Error:', error);
        }
    });
});