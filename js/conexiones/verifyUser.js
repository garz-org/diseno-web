$(document).ready(function () {
    var token = localStorage.getItem("accessToken");

    if (!token) {
        console.log("No token available, user might not be authenticated.");
        return;
    }

    jQuery.ajax({
        url: apiUsuariosUrl + 'validate',
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },

        success: function (usuario) {
            jQuery.ajax({
                url: apiUsuariosUrl + 'personas/' + usuario.id,
                type: 'GET',
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                success: function (info) {
                    persona = info.persona;
                    localStorage.setItem("personaID", persona.id);
                    let profileHTML = `<a href="../pages/my-profile.html?id=${persona.id}">`

                    if (!persona.foto) {
                        profileHTML += `<img id="foto" src="../images/examples/pfp.png" alt="${publicacion.persona.nombre}">`
                    } else {
                        profileHTML += `<img id="foto" src="${perfilImagenes}${persona.foto}">`
                    }

                    profileHTML += `
                        <span id="nombre">${persona.nombre}</span>
                    </a>
                    `;
                    $(".my-profile").append(profileHTML);
                },
                error: function (error) {
                    console.log('Error:', error);
                }
            });
        },
        error: function (error) {
            console.log('Error:', error);
        }
    });
});