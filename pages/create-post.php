<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="GARZ">
    <link rel="stylesheet" href="../css/home-navbar.css">
    <link rel="stylesheet" href="../css/create-post.css">
    <link rel="icon" href="../images/examples/pfp.pnglogo.jpg">
    <title>PinEat - Crear</title>
</head>

<body>
    <header>
        <nav>
            <a href="../pages/index.html"><img src="../images/examples/pineatBPNG.png" id="logo" alt="Logo PinEat">
            </a>
            <div class="searchbar">
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
                    fill="#9e98b3">
                    <path
                        d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
                </svg>
                <input type="search" placeholder="Buscar..." class="search-input">
            </div>
            <a href="../pages/create-post.html"><svg xmlns="http://www.w3.org/2000/svg" height="24px"
                    viewBox="0 -960 960 960" width="24px" fill="#f8f4e3">
                    <path
                        d="M440-280h80v-160h160v-80H520v-160h-80v160H280v80h160v160Zm40 200q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
                </svg></a>

            <a href="#">
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
                    fill="#f8f4e3">
                    <path
                        d="M160-200v-80h80v-280q0-83 50-147.5T420-792v-28q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v28q80 20 130 84.5T720-560v280h80v80H160Zm320-300Zm0 420q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM320-280h320v-280q0-66-47-113t-113-47q-66 0-113 47t-47 113v280Z" />
                </svg>
            </a>
            <a href="#">
                <img src="../images/examples/pfp.png" class="nav-pfp">
            </a>
        </nav>
    </header>

    <div class="post-container">
        <form action="create-post.php" method="POST">
            <div class="file-area">
                <div class="upload-section">
                    <input type="file" id="input-file" name="image" aria-label="Subir imagen" required>
                </div>
            </div>


            <div class="caption-location">
                <label for="caption">Descripción</label>
                <input type="text" id="caption" name="caption" placeholder="Añadir una descripción" required>

                <label for="location">Ubicación</label>
                <input type="text" id="location" name="location" placeholder="Añadir ubicación" required>
            </div>

            <div class="submit-section">
                <button type="submit" class="post-button" id="post-btn">Publicar</button>
            </div>
            </form>
    </div>

</body>

</html>