// --- HERO SLIDER ---
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.opacity = i === index ? "1" : "0";
        });
    }

    // tampilkan slide pertama
    showSlide(currentSlide);

    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 4000);
}
