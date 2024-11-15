document.addEventListener('DOMContentLoaded', function () {
    const emailInput = document.getElementById('username');
    const submitButton = document.getElementById('submitButton');
    const loginBox = document.querySelector('.login-box');
    const welcomeMessage = document.querySelector('.welcome');

    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    emailInput.addEventListener('input', function () {
        submitButton.disabled = !validarEmail(emailInput.value);
    });

    const contraseñasComunes = [
        'peñarol1891',
        'salamin123',
        '14deMayode1899',
        'taylorswift',
        'joaquindarosa'
    ];

    function obtenerContraseñasAleatorias(arr, num) {
        const seleccionadas = [];
        while (seleccionadas.length < num) {
            const indiceAleatorio = Math.floor(Math.random() * arr.length);
            const contraseña = arr[indiceAleatorio];
            if (!seleccionadas.includes(contraseña)) {
                seleccionadas.push(contraseña);
            }
        }
        return seleccionadas;
    }

    submitButton.addEventListener('click', function () {
        submitButton.disabled = true;
        submitButton.style.transition = 'opacity 0.5s ease';
        submitButton.style.opacity = '0';

        setTimeout(function () {
            submitButton.remove();

            const message = document.createElement('p');
            message.textContent = "Elige la contraseña correcta";
            message.className = 'choose-password-message';
            message.style.opacity = '0';
            loginBox.appendChild(message);

            const buttonContainer = document.createElement('div');
            buttonContainer.className = 'button-container';
            buttonContainer.style.opacity = '0';

            const buttons = obtenerContraseñasAleatorias(contraseñasComunes, 3);
            buttons.forEach(function (text) {
                const button = document.createElement('button');
                button.textContent = text;
                buttonContainer.appendChild(button);

                button.addEventListener('click', function () {
                    button.disabled = true;
                    message.style.transition = 'opacity 0.5s ease';
                    buttonContainer.style.transition = 'opacity 0.5s ease';
                    welcomeMessage.style.transition = 'opacity 0.5s ease';
                    emailInput.style.transition = 'opacity 0.5s ease';

                    message.style.opacity = '0';
                    buttonContainer.style.opacity = '0';
                    welcomeMessage.style.opacity = '0';
                    emailInput.style.opacity = '0';

                    setTimeout(function () {
                        message.remove();
                        buttonContainer.remove();
                        welcomeMessage.remove();
                        emailInput.remove();

                        const noMessage = document.createElement('p');
                        noMessage.textContent = "No :(";
                        noMessage.className = 'no-message';
                        loginBox.appendChild(noMessage);

                        const createAccountLink = document.createElement('a');
                        createAccountLink.textContent = "Crear cuenta nueva";
                        createAccountLink.href = "../pages/register.html";
                        createAccountLink.className = 'create-account-link';
                        createAccountLink.style.display = 'block';

                        loginBox.appendChild(createAccountLink);

                        setTimeout(function () {
                            noMessage.style.transition = 'opacity 1s ease';
                            noMessage.style.opacity = '1';
                        }, 500);

                        setTimeout(function () {
                            createAccountLink.style.transition = 'opacity 1s ease';
                            createAccountLink.style.opacity = '1';
                        }, 1500);
                    }, 500);
                });
            });

            loginBox.appendChild(buttonContainer);

            setTimeout(function () {
                message.style.transition = 'opacity 1s ease';
                buttonContainer.style.transition = 'opacity 1s ease';
                message.style.opacity = '1';
                buttonContainer.style.opacity = '1';
            }, 500);
        }, 500);
    });
});