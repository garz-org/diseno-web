$(document).ready(function () {
    // var token = localStorage.getItem("accessToken");
    // if (token == null)
    //    $(location).prop('href', '../pages/login.html');

    $.ajax({
        url: 'http://127.0.0.1:8000/api/publicaciones',
        type: 'GET',
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json",
        },
        success: function (data) {
            if (data.mensaje) {
                $('.posts-wrapper').html(`<p>${data.mensaje}</p>`);
            } else {
                data.forEach(function (publicacion) {
                    renderPublicacion(publicacion);
                });
            }
        },
        error: function (error) {
            console.log("Error al obtener las publicaciones", error);
        }
    });
});

function renderPublicacion(publicacion) {
    const postHTML = `
        <div class="post-container">
            <div class="post-header">
                <img src="../images/examples/pfp.png" alt="profile">
                <span id="nombre">${publicacion.persona ? publicacion.persona.nombre : 'Anónimo'}</span>
            </div>
            <div class="post-media">
                <img id="publicacion_media" src="${publicacion.url ? publicacion.url : '../images/examples/default.jpg'}" alt="media">
            </div>
            <div class="post-footer">
                <div class="interactions">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M14.5998 8.00033H21C22.1046 8.00033 23 8.89576 23 10.0003V12.1047C23 12.3659 22.9488 12.6246 22.8494 12.8662L19.755 20.3811C19.6007 20.7558 19.2355 21.0003 18.8303 21.0003H2C1.44772 21.0003 1 20.5526 1 20.0003V10.0003C1 9.44804 1.44772 9.00033 2 9.00033H5.48184C5.80677 9.00033 6.11143 8.84246 6.29881 8.57701L11.7522 0.851355C11.8947 0.649486 12.1633 0.581978 12.3843 0.692483L14.1984 1.59951C15.25 2.12534 15.7931 3.31292 15.5031 4.45235L14.5998 8.00033ZM7 10.5878V19.0003H18.1606L21 12.1047V10.0003H14.5998C13.2951 10.0003 12.3398 8.77128 12.6616 7.50691L13.5649 3.95894C13.6229 3.73105 13.5143 3.49353 13.3039 3.38837L12.6428 3.0578L7.93275 9.73038C7.68285 10.0844 7.36341 10.3746 7 10.5878ZM5 11.0003H3V19.0003H5V11.0003Z"></path>
                    </svg>

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M9.40017 16H3C1.89543 16 1 15.1046 1 14V11.8957C1 11.6344 1.05118 11.3757 1.15064 11.1342L4.24501 3.61925C4.3993 3.24455 4.76447 3 5.16969 3H22C22.5523 3 23 3.44772 23 4V14C23 14.5523 22.5523 15 22 15H18.5182C18.1932 15 17.8886 15.1579 17.7012 15.4233L12.2478 23.149C12.1053 23.3508 11.8367 23.4184 11.6157 23.3078L9.80163 22.4008C8.74998 21.875 8.20687 20.6874 8.49694 19.548L9.40017 16ZM17 13.4125V5H5.83939L3 11.8957V14H9.40017C10.7049 14 11.6602 15.229 11.3384 16.4934L10.4351 20.0414C10.3771 20.2693 10.4857 20.5068 10.6961 20.612L11.3572 20.9425L16.0673 14.27C16.3172 13.9159 16.6366 13.6257 17 13.4125ZM19 13H21V5H19V13Z"></path>
                    </svg>

                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M14 22.5L11.2 19H6C5.44772 19 5 18.5523 5 18V7.10256C5 6.55028 5.44772 6.10256 6 6.10256H22C22.5523 6.10256 23 6.55028 23 7.10256V18C23 18.5523 22.5523 19 22 19H16.8L14 22.5ZM15.8387 17H21V8.10256H7V17H11.2H12.1613L14 19.2984L15.8387 17ZM2 2H19V4H3V15H1V3C1 2.44772 1.44772 2 2 2Z"></path>
                    </svg>
                </div>
                <div class="caption">
                    <p id="Publicacion_contenido">${publicacion.contenido}</p>
                </div>
                <div class="post-info">
                    <span>Ver comentarios</span>
                    <br>
                    <span>${formatTimeAgo(publicacion.created_at)}</span>
                </div>
            </div>
        </div>
    `;

    $('.posts-wrapper').append(postHTML);
}

function formatTimeAgo(timestamp) {
    const now = new Date();
    const postDate = new Date(timestamp);
    const diff = Math.abs(now - postDate);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));

    if (days > 1) {
        return `Hace ${days} días`;
    } else if (days === 1) {
        return 'Hace 1 día';
    } else {
        return hours > 1 ? `Hace ${hours} horas` : 'Hace 1 hora';
    }
}