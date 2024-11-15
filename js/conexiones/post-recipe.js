$(document).ready(function () {
    $("#submitButton").click(function (e) {
        e.preventDefault();

        if ($("#media_Publicacion")[0].files.length === 0) {
            alert("Por favor, sube una imagen antes de publicar.");
            return;
        }

        var formData = new FormData();
        formData.append("persona_id", personaID);
        formData.append("grupo_id", $("#grupo_Publicacion").text() === "Ninguno" ? null : $("#grupo_Publicacion").text());
        formData.append("titulo", $("#title").val());
        formData.append("contenido", $("#caption").val());
        formData.append("archivo", $("#media_Publicacion")[0].files[0]);
        formData.append("tipo", "Receta");

        jQuery.ajax({
            url: apiPostsUrl + 'publicaciones',
            type: 'POST',
            headers: {
                "Accept": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("accessToken")}`
            },
            data: formData,
            contentType: false,
            processData: false,
            success: function (resultado) {
                alert("Receta publicada exitosamente.");
            },
            error: function (error) {
                console.log('Error:', error);
                console.log(formData);
            }
        });
    });
});
