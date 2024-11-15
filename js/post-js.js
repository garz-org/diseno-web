document.addEventListener('DOMContentLoaded', () => {


    // MANIPULACION DE DRAG AND DROP E IMAGENES

    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('media_Publicacion');
    const media = document.getElementById('media');
    const removeButton = document.getElementById('removeButton');

    // Prevenir el comportamiento predeterminado de arrastrar y soltar
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, e => e.preventDefault());
        dropzone.addEventListener(eventName, e => e.stopPropagation());
    });

    // Estilo visual al arrastrar
    ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, () => dropzone.classList.add('dragging'));
    });
    ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, () => dropzone.classList.remove('dragging'));
    });

    // Manejar el archivo cuando se suelta en la zona
    dropzone.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith('image/')) {
            const file = files[0];
            showPreview(file);
        }
    });

    // Mostrar la vista previa de la imagen
    function showPreview(file) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
            media.src = reader.result;
            media.style.display = 'block';
            dropzone.style.border = 'none';
            dropzone.style.objectFit = 'contain';
            dropzone.querySelector('span').style.display = 'none';
            removeButton.style.display = 'block';
        };
    }
    removeButton.addEventListener('click', () => {
        media.src = '';
        media.style.display = 'none';
        dropzone.style.height = '25em';
        dropzone.style.border = '2px dashed #aaa';
        dropzone.querySelector('span').style.display = 'block';
        removeButton.style.display = 'none';
        fileInput.value = '';
    });

    // Permite seleccionar archivos manualmente
    dropzone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            showPreview(fileInput.files[0]);
        }
    });


    // ESTRELLAS

    const stars = document.querySelectorAll('.star');
    const ratingValue = document.getElementById('rating-value');
    let currentRating = 0;

    stars.forEach((star, index) => {
        star.addEventListener('mouseover', () => {
            highlightStars(index + 1); // Resalta la estrella actual y todas las anteriores
        });

        star.addEventListener('click', () => {
            currentRating = index + 1;
            ratingValue.textContent = `Calificación: ${currentRating}`;
            highlightStars(currentRating); // Fija la calificación seleccionada
        });

        star.addEventListener('mouseout', () => {
            highlightStars(currentRating); // Restablece las estrellas según la calificación seleccionada
        });
    });

    function highlightStars(rating) {
        stars.forEach((star, index) => {
            star.classList.toggle('selected', index < rating); // Solo colorea hasta el rating actual
        });
    }

    //Seleccionar grupo

    const selectedOption = document.querySelector('.selected-option');
    const optionsContainer = document.querySelector('.options-container');
    const options = document.querySelectorAll('.option');

    // Mostrar/Ocultar opciones al hacer clic en el elemento seleccionado
    selectedOption.addEventListener('click', () => {
        optionsContainer.style.display = optionsContainer.style.display === 'none' || optionsContainer.style.display === '' ? 'block' : 'none';
    });

    // Cambiar el texto del elemento seleccionado al hacer clic en una opción
    options.forEach(option => {
        option.addEventListener('click', (event) => {
            selectedOption.innerText = event.target.innerText;
            optionsContainer.style.display = 'none'; // Cerrar el menú después de seleccionar
        });
    });

    // Cerrar el menú al hacer clic fuera de él
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.custom-select')) {
            optionsContainer.style.display = 'none';
        }
    });
});