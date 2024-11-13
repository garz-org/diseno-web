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

        success: function (resultado) {
            console.log(resultado);
        },
        error: function (error) {
            console.log('Error:', error);
        }
    });
});