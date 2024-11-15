$(document).ready(function () {
    $("#submitButton").click(function (e) {
        e.preventDefault();

        if ($("#media_Publicacion")[0].files.length === 0) {
            alert("Por favor, sube una imagen antes de publicar.");
            return;
        }

        const estrellas = $(".star.selected").data("value");
        if (!estrellas) {
            alert("Por favor, selecciona una calificación antes de publicar.");
            return;
        }

        var formData = new FormData();
        formData.append("persona_id", personaID);
        formData.append("grupo_id", $("#grupo_Publicacion").text() === "Ninguno" ? null : $("#grupo_Publicacion").text());
        formData.append("titulo", $("#title").val());
        formData.append("contenido", $("#caption").val());
        formData.append("ubicacion", $("#location").val());
        formData.append("archivo", $("#media_Publicacion")[0].files[0]);
        formData.append("tipo", "Review");
        formData.append("estrellas", estrellas);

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
                alert("Review publicada exitosamente.");
            },
            error: function (error) {
                console.log('Error:', error);
            }
        });
    });

    $(".star").click(function () {
        $(".star").removeClass("selected");
        $(this).addClass("selected");
        $("#rating-value").text("Calificación: " + $(this).data("value"));
    });
});
