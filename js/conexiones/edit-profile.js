$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    jQuery.ajax({
        url: apiUsuariosUrl + 'personas/' + id,
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },
        success: function (data) {
            let persona = data.persona;
            let editHTML = `
            <div class="profile-edit-container">
                    <h2>Editar Perfil</h2>
                        <div class="data-input-container">
                            <label>Foto de perfil</label>
                            <div id="dropzone">
                                <span>
                                    Elige un archivo o arrastralo hasta aqui
                                </span>
                                <img id="media" alt="Image Preview" />
                                <input type="file" id="media_Publicacion" style="display: none;" />
                            </div>
                        </div>

                        <div class="data-input-container">
                            <button id="removeButton" style="display: none;">Eliminar imagen</button>
                        </div>


                        <div class="data-input-container">
                            <label for="nombre_Persona">Nombre</label>
                            <input type="text" id="nombre_Persona" value="${persona.nombre}">
                        </div>

                        <div class="data-input-container">
                            <label for="apellido_Persona">Apellido</label>
                            <input type="text" id="apellido_Persona" value="${persona.apellido}">
                        </div>

                        <div class="data-input-container">
                            <label for="biografia_Persona">Biografía</label>
                            <textarea id="biografia_Persona" rows="4">${persona.biografia}</textarea>
                        </div>

                        <div class="data-input-container">
                            <label>Perfil Público</label>
                            <label class="toggle-switch">
                                <input type="checkbox" id="profile-privacy">
                                <span class="slider"></span>
                            </label>
                        </div>

                        <button type="button" id="submitButton">Guardar cambios</button>

                    <div id="confirmation-message" class="hidden">¡Perfil guardado exitosamente!</div>
                </div>
                `
            $(".middle").append(editHTML);
        },
        error: function (error) {
            console.error('Error:', error);
        }
    });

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
