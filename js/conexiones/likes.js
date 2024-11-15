$(document).ready(function () {
    setTimeout(function () {
        $(".like").click(function (e) {
            e.preventDefault();

            const id = this.id;
            const publicacionID = id.split('_')[1];

            if (!personaID) {
                console.log('Persona ID no está definido');
                return;
            }

            var formData = new FormData();
            formData.append("publicacion_id", publicacionID);
            formData.append("persona_id", personaID);
            formData.append("like", 1);

            jQuery.ajax({
                url: apiPostsUrl + 'interacciones',
                type: 'POST',
                headers: {
                    "Accept": "application/json",
                    "Authorization": `Bearer ${localStorage.getItem("accessToken")}`
                },
                data: formData,
                contentType: false,
                processData: false,
                success: function (resultado) {
                    alert("¡Like registrado con éxito!");
                },
                error: function (error) {
                    console.log('Error:', error);
                    alert("Hubo un problema al registrar el like.");
                }
            });
        }, 1000);
    });
});

