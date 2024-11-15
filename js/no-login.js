$(document).ready(function () {
    var token = localStorage.getItem("accessToken");
    if (token == null)
        $(location).prop('href', '../pages/login.html');
});