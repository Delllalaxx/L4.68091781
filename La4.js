const images = document.querySelectorAll(".gallary img");
const modal = document.querySelector(".modal");
const fullImg = document.querySelector(".full-image");

images.forEach(img => {
    img.addEventListener("click", () => {
        fullImg.src = img.src;
        modal.classList.add("open");
    });
});

modal.addEventListener("click", e => {
    if (e.target === modal) {
        modal.classList.remove("open");
    }
});
