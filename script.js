let slideIndex = 0;
const slides = document.querySelector(".slides");
const totalSlides = slides.children.length;

document.querySelector(".next").addEventListener("click", () => {
  slideIndex = (slideIndex + 1) % totalSlides;
  updateSlide();
});

document.querySelector(".prev").addEventListener("click", () => {
  slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
  updateSlide();
});

function updateSlide() {
  slides.style.marginLeft = `-${slideIndex * 100}%`;
}

// Auto-slide every 4s
setInterval(() => {
  slideIndex = (slideIndex + 1) % totalSlides;
  updateSlide();
}, 4000);
