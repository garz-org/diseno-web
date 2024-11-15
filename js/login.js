$(document).ready(function(){  
    var token = localStorage.getItem("accessToken");
    if(token != null)
        $(location).prop('href', '../pages/homepage.html');

    $("#submitButton").click(function(){
        var username = $("#username").val();
        var password = $("#password").val();
        
        var data = {
            "username": username,
            "password": password,
            "grant_type" : "password",
            "client_id" : 101,
            "client_secret" : "wEsEQAZZyaURU2ohbRveH6SWS7sloIOQ1ORcuy2s"
        }

        jQuery.ajax({  
            url: 'http://127.0.0.1:8003/oauth/token',  
            type: 'POST',
            headers: {
                "Accept" : "application/json",
                "Content-Type" : "application/json",
            },
            data: JSON.stringify(data),
            
            success: function(resultado) {  
                localStorage.setItem("accessToken", resultado.access_token);
                $(location).prop('href', '../pages/homepage.html');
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