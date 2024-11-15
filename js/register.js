$(document).ready(function () {
    var token = localStorage.getItem("accessToken");
    if (token != null)
        $(location).prop('href', '../pages/homepage.html');

    $("#submitButton").click(function () {
        var data = {
            "name": $("#name").val(),
            "email": $("#email").val(),
            "password": $("#password").val(),
            "password_confirmation": $("#password_confirmation").val()
        }

        jQuery.ajax({
            url: apiUsuariosUrl + 'user',
            type: 'POST',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            data: JSON.stringify(data),

            success: function (resultado) {
                $(location).prop('href', '../pages/login.html');
                alert("Se ha registrado exitosamente, por favor Inicie Sesión.");
            },

            error: function (resultado) {
                if (resultado.responseJSON.error == "invalid_grant")
                    $("#mensaje").html(resultado.responseJSON.message);
                if (resultado.responseJSON.error == "invalid_request")
                    $("#mensaje").html(resultado.responseJSON.hint);

            }
        });
    });
});  