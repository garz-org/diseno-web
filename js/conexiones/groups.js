$(document).ready(function () {
    jQuery.ajax({
        url: 'http://localhost:8002/api/grupos/',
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
            "grupo_id": $("#grupo_id").val(),
            "nombre": $("#nombre").val(),
            "biografia": $("#biografia").val(),
            "foto": $("#foto").val(),
        }

        jQuery.ajax({
            url: 'http://localhost:8002/api/grupos/',
            type: 'POST',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            data: JSON.stringify(data),

            success: function (resultado) {
                alert("Grupo creado exitosamente.");
            },
        });
    });

    $("#editButton").click(function () {
        var grupo_id = $("#grupo_id").val();
        var data = {
            "nombre": $("#nombre").val(),
            "biografia": $("#biografia").val(),
            "foto": $("#foto").val(),
        }

        jQuery.ajax({
            url: `http://localhost:8002/api/grupos/${grupo}`,
            type: 'PUT',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            data: JSON.stringify(data),

            success: function (resultado) {
                alert("Grupo editado exitosamente.");
            },
        });
    });

    $("#deleteButton").click(function () {
        var grupo_id = $("#grupo_id").val();

        jQuery.ajax({
            url: `http://localhost:8002/api/grupos/${grupo}`,
            type: 'DELETE',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },

            success: function (resultado) {
                alert("Grupo eliminado exitosamente.");
            },
        });
    });
});  