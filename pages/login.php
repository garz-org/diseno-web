<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="GARZ">
    <link rel="stylesheet" href="../css/login-register-styles.css">
    <title>PinEat - Iniciar Sesión</title>
</head>

<body>
<main>
<div class="welcome-to-pineat">
        <h1>Bienvenido a</h1>
        <img id="logo-login" src="../images/examples/pineatNPNG.png" alt="Logo PinEat">
    </div>
        <div class="orange-container">
            <h2>Iniciar Sesión</h2>
            <br>
            <form action="login.php" method="POST">
                <label for="input-email">Email</label>
                <br>
                <input type="email" id="login-input-email" name="email" placeholder="" required>
                <br>
                <label for="input-password">Contraseña</label>
                <br>
                <input type="password" id="login-input-password" name="password" placeholder="" required>
                <br>
                <button type="submit" id="login-btn-enter">Entrar</button>
                <br>
                <br>
                <a href="#">¿Olvidaste tu contraseña?</a>
                <br>
                <a href="register.php" target="_blank">¿No tienes una cuenta? <strong>Regístrate</strong></a>
            </form>
        </div>
    </main>
    <footer>
        <p>Derechos Reservados PinEat</p>
        <p>Políticas de Privacidad</p>
        <p>Sobre nosotros</p>
    </footer>
</body>

</html>