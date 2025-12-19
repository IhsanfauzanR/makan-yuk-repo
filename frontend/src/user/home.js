document.addEventListener("DOMContentLoaded", () => {

    // POPUP
    const popupAd = document.getElementById("popup-ad");
    const closePopup = document.getElementById("close-popup");

    if (!sessionStorage.getItem("visited")) {
        popupAd.classList.remove("opacity-0", "pointer-events-none");
        popupAd.querySelector("div").classList.remove("scale-95");
        sessionStorage.setItem("visited", "true");
    }

    closePopup.addEventListener("click", () => {
        popupAd.classList.add("opacity-0", "pointer-events-none");
        popupAd.querySelector("div").classList.add("scale-95");
    });

    popupAd.addEventListener("click", (e) => {
        if (e.target === popupAd) {
            closePopup.click();
        }
    });

    document.getElementById("loginBtn")?.addEventListener("click", () => {
        window.location.href = "/public/admin/login.html";
    });
    
    // ExploreMenuBtn 
    const exploreBtn = document.getElementById("ExploreMenuBtn");
    if (exploreBtn) {
        exploreBtn.addEventListener("click", () => {
            window.location.href = "/public/user/menu_page.html";
        });
    }

    // --- HERO SLIDER ---
    let currentSlide = 0;
    const slides = document.querySelectorAll(".slide");

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.style.opacity = i === index ? "1" : "0";
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    setInterval(nextSlide, 4000);
});
