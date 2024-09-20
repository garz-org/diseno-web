const dropArea = document.querySelector(".drop-area");
const button = dropArea.querySelector("button");
const input = dropArea.querySelector("#input-file");
const postButton = document.getElementById("post-btn");
let uploadedImage = null; 

button.addEventListener("click", () => {
    input.click();
});

input.addEventListener("change", handleFileUpload);

dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.classList.add("dragover");
});

dropArea.addEventListener("dragleave", () => {
    dropArea.classList.remove("dragover");
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.classList.remove("dragover");
    const files = e.dataTransfer.files;
    handleFileUploadFromDrop(files);
});

function handleFileUploadFromDrop(files) {
    previewImages(files);
}

function handleFileUpload(e) {
    const files = e.target.files;
    previewImages(files);
}

function previewImages(files) {
    const file = files[0];

    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onload = function (e) {
            const imageUrl = e.target.result;

            dropArea.style.display = "none"; 

            const img = document.createElement("img");
            img.src = imageUrl;
            img.classList.add("uploaded-image"); 
            document.querySelector(".upload-section").appendChild(img);
            uploadedImage = imageUrl; 
        };
    }
}

postButton.addEventListener("click", () => {
    const caption = document.getElementById("caption").value;
    const location = document.getElementById("location").value;

    if (!uploadedImage) {
        alert("Please upload an image.");
        return;
    }

    if (!caption.trim() || !location.trim()) {
        alert("Please fill in both the caption and location.");
        return;
    }

    const postData = {
        image: uploadedImage,
        caption: caption,
        location: location
    };

    console.log(postData);
    alert("Post submitted successfully!");
});
