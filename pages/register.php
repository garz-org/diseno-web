<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="GARZ">
    <link rel="stylesheet" href="../css/login-register-styles.css">
    <link rel="icon" href="photos/logo.jpg">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        rel="stylesheet">
    <title>PinEat - Crear Cuenta</title>
</head>

<body>

    <main>
        <div class="welcome-to-pineat">
            <h1>Bienvenido a</h1>
            <img id="logo-login" src="photos/pineatNPNG.png" alt="Logo PinEat">
        </div>
        <div class="orange-container">
            <h2>Crear Cuenta</h2>
            <br>
            <form action="register.php" method="POST">
                <label for="register-input-username">Usuario</label>
                <br>
                <input type="text" id="register-input-username" name="username" placeholder="" required>
                <br>
                <label for="register-input-email">Email</label>
                <br>
                <input type="email" id="register-input-email" name="email" placeholder="" required>
                <br>
                <label for="register-input-password">Contraseña</label>
                <br>
                <input type="password" id="register-input-password" name="password" placeholder="" required>
                <br>
                <label for="register-confirm-password">Confirmar Contraseña</label>
                <br>
                <input type="password" id="register-confirm-password" name="confirm_password" placeholder="" required>
                <br>
                <button type="submit" id="register-btn-enter">Siguiente</button>
                <br>
                <br>
                <a href="login.php" target="_blank">¿Ya tienes una cuenta? <strong>Inicia Sesión</strong></a>
            </form>
        </div>
    </main>

    <footer>
        <p>Derechos Reservados PinEat</p>
        <a href="#">Políticas de Privacidad</a>
        <a href="#">Sobre nosotros</a>
    </footer>

</body>

</html>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="GARZ">
    <link rel="stylesheet" href="../css/login-register-styles.css">
    <title>PinEat - Crear Cuenta</title>
</head>

<body>

    <main>
        <div class="welcome-to-pineat">
            <h1>Bienvenido a</h1>
            <img id="logo-login" src="images/examples/pineatNPNG.png" alt="Logo PinEat">
        </div>
        <div class="orange-container">
            <h2>Crear Cuenta</h2>
            <br>
            <form action="register.php" method="POST">
                <label for="register-input-username">Usuario</label>
                <br>
                <input type="text" id="register-input-username" name="username" placeholder="" required>
                <br>
                <label for="register-input-email">Email</label>
                <br>
                <input type="email" id="register-input-email" name="email" placeholder="" required>
                <br>
                <label for="register-input-password">Contraseña</label>
                <br>
                <input type="password" id="register-input-password" name="password" placeholder="" required>
                <br>
                <label for="register-confirm-password">Confirmar Contraseña</label>
                <br>
                <input type="password" id="register-confirm-password" name="confirm_password" placeholder="" required>
                <br>
                <button type="submit" id="register-btn-enter">Siguiente</button>
                <br>
                <br>
                <a href="login.php" target="_blank">¿Ya tienes una cuenta? <strong>Inicia Sesión</strong></a>
            </form>
        </div>
    </main>

    <footer>
        <p>Derechos Reservados PinEat</p>
        <a href="#">Políticas de Privacidad</a>
        <a href="#">Sobre nosotros</a>
    </footer>

</body>

</html>