const carouselSlide = document.getElementById("carouselSlide");
const carouselImages = document.querySelectorAll("#carouselSlide img");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let counter = 0;

function showSlide(index) {
  if (index >= carouselImages.length) counter = 0;
  if (index < 0) counter = carouselImages.length - 1;
  carouselSlide.style.transform = `translateX(${-counter * 100}%)`;
}

nextBtn.addEventListener("click", () => {
  counter++;
  showSlide(counter);
});

prevBtn.addEventListener("click", () => {
  counter--;
  showSlide(counter);
});