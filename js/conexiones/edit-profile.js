$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    $("#submitButton").click(function (e) {
        e.preventDefault();

        if (!$("#nombre_Persona").val()) {
            alert("Por favor, ingresa un nombre.");
            return;
        }

        var formData = new FormData();
        formData.append("nombre", $("#nombre_Persona").val());
        formData.append("apellido", $("#apellido_Persona").val());
        formData.append("biografia", $("#biografia_Persona").val());
        formData.append("publico", $("#profile-privacy").is(":checked") ? 1 : 0);
        formData.append('_method', 'PUT');


        if ($("#media_Publicacion")[0].files.length > 0) {
            formData.append("foto", $("#media_Publicacion")[0].files[0]);
        }

        jQuery.ajax({
            url: apiUsuariosUrl + 'personas/' + id,
            type: 'POST',
            headers: {
                "Accept": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("accessToken")}`
            },
            data: formData,
            contentType: false,
            processData: false,
            success: function (resultado) {
                $("#confirmation-message").removeClass("hidden");
                alert("Perfil editado exitosamente.");
            },
            error: function (error) {
                console.log('Error:', error);

                for (let [key, value] of formData.entries()) {
                    console.log(key, value);
                }
            }
        });
    });
});
