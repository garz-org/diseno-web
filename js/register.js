$(document).ready(function () {
    var token = localStorage.getItem("accessToken");
    if (token != null)
        $(location).prop('href', '../pages/index.html');

    $("#submitButton").click(function () {
        var data = {
            "name": $("#name").val(),
            "email": $("#email").val(),
            "password": $("#password").val(),
            "password_confirmation": $("#password_confirmation").val()
        }

        jQuery.ajax({
            url: 'http://127.0.0.1:8000/api/user',
            type: 'POST',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            data: JSON.stringify(data),

            success: function (resultado) {
                alert("Hola");
            },
        });
    });
});  