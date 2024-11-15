$(document).ready(function(){  
    var token = localStorage.getItem("accessToken");
    if(token == null)
        $(location).prop('href', '../pages/login.html');

    $("#logout-btn").click(function(){
            jQuery.ajax({  
                url: apiUsuariosUrl + 'logout',  
                type: 'GET',
                headers: {
                    "Accept" : "application/json",
                    "Content-Type" : "application/json",
                    "Authorization" : "Bearer " + token
                },
                success: function(resultado) {  
                    localStorage.removeItem("accessToken");
                    alert("Se ha cerrado sesión exitosamente");
                    $(location).prop('href', '../pages/login.html');    
                },
                
                error: function(resultado){
                    alert("Hubo un error");
                } 
                
            });  

        });

    
});  