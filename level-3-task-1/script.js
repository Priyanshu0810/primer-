const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeBtn = document.getElementById("closeBtn");

// Open image in lightbox

galleryImages.forEach(function (image) {
  image.addEventListener("click", function () {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.classList.add("active");
  });
});

// Close button

closeBtn.addEventListener("click", function () {
  lightbox.classList.remove("active");
});

// Close when clicking outside image

lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

// Close with Escape key

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    lightbox.classList.remove("active");
  }
});
