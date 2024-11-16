$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const gID = urlParams.get('gID');

    jQuery.ajax({
        url: apiGruposUrl + 'grupos/' + gID,
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },

        success: function (data) {
            console.log(data);
            const grupo = data.grupo;
            let userHTML = `
                <div class="profile-header">
                `
            if (!grupo.foto) {
                userHTML += `
                <div class="photo">
                    <img id="foto_grupo" src="../images/examples/pfp.png" alt="${grupo.nombre}">
                </div>
                `
            } else {
                userHTML += `
                <img id="foto_grupo" src="${perfilImagenes}${grupo.foto}">
                `
            }
            userHTML += `
            <div class="info">
                        <div class="user">
                            <span id="nombre_Grupo">${grupo.nombre}</span>
                            <a href="../pages/edit-group.html?id=${grupo.id}">
                                <button id="edit-profile-btn" data-section="groups" data-value="edit-group">Editar
                                    grupo</button>
                            </a>
                            <button id="leave-group-btn" data-section="groups" data-value="leave-group">Abandonar
                                grupo</button>
                        </div>
                        <div class="numbers">
                            <div>
                                <span id="numero-publicaciones">#</span>
                                <span data-section="profile" data-value="posts">Publicaciones</span>
                            </div>
                            <div>
                                <span id="numero-miembros">#</span>
                                <button id="members-btn" data-section="profile" data-value="members"> Miembros</button>
                            </div>
                            <div>
                            </div>
                        </div>
                        <div class="biografia_Grupo">${grupo.biografia}
                        </div>
                    </div>
                </div>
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
});