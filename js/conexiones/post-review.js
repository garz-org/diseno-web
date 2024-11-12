$(document).ready(function () {
    jQuery.ajax({
        url: 'http://localhost:8000/api/publicaciones',
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },

        success: function (resultado) {
            console.log(resultado);
        },

        error: function (resultado) {

        }

    });

    $("#submitButton").click(function () {
        var data = {
            "persona_id": $("#persona_id").val(),
            "grupo_id": $("#grupo_id").val(),
            "titulo": $("#titulo").val(),
            "contenido": $("#contenido").val(),
            "archivo": $("#archivo").val(),
            "tipo": "Review",
            "estrellas" : $("#estrellas").val()
        }

        jQuery.ajax({
            url: 'http://localhost:8000/api/publicaciones',
            type: 'POST',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            data: JSON.stringify(data),

            success: function (resultado) {
                alert("Review publicada exitosamente.");
            },
        });
    });
});  