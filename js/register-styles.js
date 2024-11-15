const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordConfirmationInput = document.getElementById('password_confirmation');
const submitButton = document.getElementById('submitButton');
const form = document.getElementById('loginForm');
const mensajeDiv = document.getElementById('mensaje');

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validateForm() {
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    const passwordConfirmationValue = passwordConfirmationInput.value.trim();

    if (nameValue && validarEmail(emailValue) && passwordValue.length >= 8) {
        if (passwordValue === passwordConfirmationValue) {
            submitButton.disabled = false;
            mensajeDiv.textContent = '';
        } else {
            submitButton.disabled = true;
            mensajeDiv.textContent = 'Las contraseñas no coinciden.';
        }
    } else {
        submitButton.disabled = true;
        mensajeDiv.textContent = '';
    }
}

nameInput.addEventListener('input', validateForm);
emailInput.addEventListener('input', validateForm);
passwordInput.addEventListener('input', validateForm);
passwordConfirmationInput.addEventListener('input', validateForm);

form.addEventListener('submit', function(event) {
    if (submitButton.disabled) {
        event.preventDefault();
    }
});
