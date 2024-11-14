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
            console.log(usuario);
            localStorage.setItem("personaID", usuario.id);
            let profileHTML = `
                <a href="../pages/my-profile.html?id=${usuario.id}">
                    <img src="../images/examples/pfp.png" id="foto">
                    <span id="nombre">${usuario.name}</span>
                </a>
            `;
            $(".my-profile").append(profileHTML);
        },
        error: function (error) {
            console.log('Error:', error);
        }
    });
});