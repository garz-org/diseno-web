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
            const userHTML = `
                <div class="profile-header">
                    <div class="photo">
                        <img src="../images/examples/pfp.png" id="foto_Persona">
                    </div>
                    <div class="info">

                        <div class="user">
                            <span id="nombre_Persona">${persona.nombre} ${persona.apellido}</span>
                            <a href="../pages/edit-profile.html">
                                <button id="edit-profile-btn" data-section="profile" data-value="edit-profile">Editar
                                    perfil</button>
                            </a>
                            <button id="logout-btn" data-section="profile" data-value="logout">Cerrar Sesion</button>
                        </div>
                        <div class="numbers">
                            <div>
                                <span id="numero-posts">#</span>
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
                        </div>

                        <div class="biografia_Persona">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi iusto reiciendis a saepe
                            voluptatem quis quisquam rem, corrupti nihil amet quod quas, expedita voluptate quidem id.
                            Alias totam aliquid eveniet!
                        </div>
                    </div>
                </div>
                `;
            $(".profile-container").append(userHTML);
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

            if (publicaciones.length === 0) {
                $('#posts-container').html('<p>No hay publicaciones disponibles para este usuario.</p>');
            } else {
                let postsHTML = `
                    <div class="posts-container">
                        <div class="posts">
                    `
                publicaciones.forEach(function (publicacion) {
                    postsHTML += `
                        <div class="post">
                            <a href="../pages/recipe.html?id=${publicacion.id}">
                                <img id="media_Publicacion" src="../images/examples/food1.jpg" alt="Imagen de publicación">
                            </a>
                        </div>
                `
                });
                postsHTML += `
                    </div>
                </div>
                `
                $('.profile-container').html(postsHTML);
            }
        },
        error: function (error) {
            console.log('Error:', error);
        }
    });
});