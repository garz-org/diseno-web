var apiPostsUrl = "http://127.0.0.1:8002/api/";

var apiUsuariosUrl = "http://localhost:8003/api/";

var apiGruposUrl = "http://localhost:8001/api/";

var postImagenes = "http://localhost:8002/imagenes/";
var perfilImagenes = "http://localhost:8003/imagenes/";

var frontEndUrl = "http://127.0.0.1:5501/";

var personaID = null;
var checkPersonaID = setInterval(function () {
    personaID = localStorage.getItem("personaID");
    if (personaID) {
        console.log("Persona ID:", personaID);
        clearInterval(checkPersonaID);
    }
}, 1000);