const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const submitButton = document.getElementById('submitButton');
const form = document.getElementById('loginForm');

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validateForm() {
    const usernameValue = usernameInput.value;
    const passwordValue = passwordInput.value;

    if (validarEmail(usernameValue) && passwordValue.length >= 8) {
        submitButton.disabled = false;
    } else {
        submitButton.disabled = true;
    }
}

usernameInput.addEventListener('input', validateForm);
passwordInput.addEventListener('input', validateForm);

form.addEventListener('submit', function(event) {
    if (submitButton.disabled) {
        event.preventDefault();
    }
});