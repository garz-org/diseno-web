$(document).ready(function () {
    $(document).on('click', '.like', function () {
        const postId = $(this).attr('id').split('_')[1];
        const requestData = {
            publicacion_id: postId,
            persona_id: personaID,
            like : 1
        };

        $.ajax({
            url: apiPostsUrl + 'interacciones',
            type: 'POST',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            data: JSON.stringify(requestData),
            success: function (response) {
                alert("¡Te ha gustado esta publicación!");
            },
            error: function (error) {
                alert("Hubo un error al intentar registrar tu like.");
            }
        });
    });
});
