const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const passwordConfirmationInput = document.getElementById('password-confirmation');
const submitButton = document.getElementById('submitButton');
const form = document.getElementById('loginForm');

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validateForm() {
    const usernameValue = usernameInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    const passwordConfirmationValue = passwordConfirmationInput.value.trim();

    if (validarEmail(usernameValue) && passwordValue.length >= 8 && passwordValue === passwordConfirmationValue) {
        submitButton.disabled = false;
    } else {
        submitButton.disabled = true;
    }
}

usernameInput.addEventListener('input', validateForm);
passwordInput.addEventListener('input', validateForm);
passwordConfirmationInput.addEventListener('input', validateForm);

form.addEventListener('submit', function(event) {
    if (submitButton.disabled) {
        event.preventDefault();
    }
});