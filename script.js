const images = [
    "assets/images/profile-1.jpeg",
    "assets/images/profile-2.jpeg"
];

let currentImage = 0;
const imageElement = document.getElementById("profileImage");
const badgeElement = document.querySelector(".photo-badge");

function showImage(index) {
    currentImage = (index + images.length) % images.length;
    imageElement.classList.add("is-changing");

    window.setTimeout(() => {
        imageElement.src = images[currentImage];
        imageElement.alt = `Musenge Sela Dorcas - profile photo ${currentImage + 1}`;
        badgeElement.textContent = `Profile ${currentImage + 1} of ${images.length}`;
        imageElement.classList.remove("is-changing");
    }, 180);
}

document.getElementById("nextImage").addEventListener("click", () => {
    showImage(currentImage + 1);
});

document.getElementById("previousImage").addEventListener("click", () => {
    showImage(currentImage - 1);
});

imageElement.addEventListener("click", () => {
    showImage(currentImage + 1);
});
