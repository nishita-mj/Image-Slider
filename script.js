const slides = document.querySelectorAll(".slides img");
const thumbs = document.querySelectorAll(".thumb");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const progress = document.querySelector(".progress");

let index = 0;
let interval;
let duration = 3000;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  thumbs.forEach(t => t.classList.remove("active"));

  slides[i].classList.add("active");
  thumbs[i].classList.add("active");
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
  resetProgress();
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
  resetProgress();
}

next.addEventListener("click", nextSlide);
prev.addEventListener("click", prevSlide);

thumbs.forEach((thumb, i) => {
  thumb.addEventListener("click", () => {
    index = i;
    showSlide(index);
    resetProgress();
  });
});

function startAutoSlide() {
  interval = setInterval(nextSlide, duration);
}

function stopAutoSlide() {
  clearInterval(interval);
}

const slider = document.querySelector(".slider");

slider.addEventListener("mouseenter", stopAutoSlide);
slider.addEventListener("mouseleave", startAutoSlide);

showSlide(index);
startAutoSlide();
resetProgress();