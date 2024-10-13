$(document).ready(function(){  
    var token = localStorage.getItem("accessToken");
    if(token != null)
        $(location).prop('href', '../pages/index.html');

    $("#submitButton").click(function(){
        var name = $("#name").val();
        var email = $("#email").val();
        var password = $("#password").val();
        
        var data = {
            "name": name,
            "email": email,
            "password": password
        }

        jQuery.ajax({  
            url: 'http://127.0.0.1:8000/api/user',  
            type: 'POST',
            headers: {
                "Accept" : "application/json",
                "Content-Type" : "application/json",
            },
            data: JSON.stringify(data),
            
            success: function(resultado) {  
                $(location).prop('href', '../pages/login.html');
                $("#mensaje").html("Usuario creado exitosamente.");       
            },
            
            error: function(resultado){
                if(resultado.responseJSON.error == "invalid_grant")
                    $("#mensaje").html(resultado.responseJSON.message);
                if(resultado.responseJSON.error == "invalid_request")
                    $("#mensaje").html(resultado.responseJSON.hint);
                
            } 
            
        });  
    });
    
});  