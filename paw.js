// Hamburger Menu (unchanged)
const hamMenu = document.querySelector(".ham-menu");
const offScreenMenu = document.querySelector(".off-screen-menu");

hamMenu.addEventListener("click", () => {
  hamMenu.classList.toggle("active");
  offScreenMenu.classList.toggle("active");
});

//SLIDERS
const slidesContainer = document.querySelector('.slides');
const slides = document.querySelectorAll('.slide');
const navButtons = document.querySelectorAll('.nav-btn');

let currentIndex = 0;
let interval;

// Show selected slide
function showSlide(index) {
  currentIndex = index;
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;

  navButtons.forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });
}

// Go to next slide (loop)
function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

// Auto slide
function startAutoSlide() {
  interval = setInterval(nextSlide, 5000);
}

// Manual buttons
navButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    clearInterval(interval);
    showSlide(index);
    startAutoSlide();
  });
});

// Initialize
showSlide(0);
startAutoSlide();
