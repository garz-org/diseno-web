# PinEat · Frontend

Interfaz web de **PinEat**, una red social gastronómica donde los usuarios publican **recetas**, **reseñas** de lugares y **eventos**, se unen a **grupos** e interactúan con likes y comentarios.

Este repositorio contiene el frontend. Consume tres APIs REST hechas en Laravel ([api-usuarios](https://github.com/garz-org/api-usuarios), [api-posts](https://github.com/garz-org/api-posts) y [api-grupos](https://github.com/garz-org/api-grupos)).

## Funcionalidades

- Registro, inicio de sesión, cierre de sesión y recuperación de contraseña
- Feed principal con publicaciones de recetas, reseñas y eventos
- Creación de publicaciones con subida de imágenes (drag & drop con Dropzone)
- Likes y comentarios en publicaciones
- Perfil propio y de otros usuarios, con edición de perfil
- Grupos: crear, editar y ver los grupos propios
- Sección de exploración y listado de eventos
- Interfaz en **español e inglés** (archivos de idioma en `languages/`)

## Tecnologías

- HTML5, CSS3 y JavaScript
- jQuery para las llamadas AJAX a las APIs
- Dropzone.js para subir archivos
- Autenticación OAuth2 (Laravel Passport) con el token guardado en `localStorage`

## Estructura

```
pages/            18 pantallas (login, register, homepage, profile, explore, events...)
css/              estilos por pantalla
js/               lógica general (login, registro, layout, logout, dropzone)
js/conexiones/    llamadas a las APIs (feed, perfil, grupos, likes, publicaciones)
languages/        traducciones es / en
images/, fonts/   recursos gráficos y tipografía Poppins
```

## Cómo correrlo

1. Levantá las APIs con el repo [docker](https://github.com/garz-org/docker).
2. Revisá las URLs de las APIs en `js/conexiones/globals.js`:

   | API | URL por defecto |
   |---|---|
   | api-grupos | `http://localhost:8001/api/` |
   | api-posts | `http://127.0.0.1:8002/api/` |
   | api-usuarios | `http://localhost:8003/api/` |

3. En `js/login.js`, reemplazá `TU_CLIENT_SECRET` por el secret del cliente OAuth que genera `php artisan passport:install` en api-usuarios.
4. Serví la carpeta con un servidor estático, por ejemplo la extensión Live Server de VS Code (puerto 5501), y abrí `pages/login.html`.

## Proyecto PinEat

| Repo | Descripción |
|---|---|
| **diseno-web** | Frontend (este repo) |
| [api-usuarios](https://github.com/garz-org/api-usuarios) | Usuarios, perfiles, amistades y autenticación |
| [api-posts](https://github.com/garz-org/api-posts) | Publicaciones, comentarios, likes, eventos y reseñas |
| [api-grupos](https://github.com/garz-org/api-grupos) | Grupos y roles |
| [backoffice](https://github.com/garz-org/backoffice) | Panel de administración |
| [pineatDB](https://github.com/garz-org/pineatDB) | Base de datos MySQL |
| [docker](https://github.com/garz-org/docker) | Entorno de desarrollo con Docker Compose |
| [ansible](https://github.com/garz-org/ansible) | Aprovisionamiento del servidor |
| [centOS7](https://github.com/garz-org/centOS7) | Configuración del servidor CentOS 7 |

## Autores

Proyecto del grupo **GARZ**, 3.º BH de la Escuela Superior de Informática (ESI, UTU), Uruguay, 2024.

| Integrante | Rol | Trabajo principal |
|---|---|---|
| **Anna Mourelle** | Coordinadora (líder) | Infraestructura (Ansible, Docker), APIs, backoffice, frontend y base de datos |
| **Zoé Cardoso** | Sub-coordinadora | Frontend, organización del [tablero del proyecto](https://github.com/orgs/garz-org/projects/1/views/1) y plan de empresa (Formación Empresarial) |
| **Gonzalo Gaite** | Miembro | Base de datos y documentación de Análisis y Diseño de Aplicaciones |
