import { fetchActiveBanners } from "../api/bannerUser.js";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;

document.addEventListener("DOMContentLoaded", () => {
  // POPUP
  const popupAd = document.getElementById("popup-ad");
  const closePopup = document.getElementById("close-popup");

  if (popupAd && closePopup) {
    if (!sessionStorage.getItem("visited")) {
      popupAd.classList.remove("opacity-0", "pointer-events-none");
      popupAd.querySelector("div")?.classList.remove("scale-95");
      sessionStorage.setItem("visited", "true");
    }

    closePopup.addEventListener("click", () => {
      popupAd.classList.add("opacity-0", "pointer-events-none");
      popupAd.querySelector("div")?.classList.add("scale-95");
    });

    popupAd.addEventListener("click", (e) => {
      if (e.target === popupAd) closePopup.click();
    });
  }


  // LOGIN BUTTON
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


// HERO BANNER (API) + SLIDER
const bannerContainer = document.getElementById("banner-slides");
const bannerTitle = document.getElementById("banner-title");

let currentSlide = 0;
let slides = [];
let banners = [];
let sliderInterval = null;

function isBannerChanged(newBanners) {
  if (newBanners.length !== banners.length) return true;
  return newBanners.some((b, i) => b.id !== banners[i]?.id);
}

async function loadBanners() {
  try {
    if (!bannerContainer) return;

    const newBanners = await fetchActiveBanners();

    if (isBannerChanged(newBanners)) {
      banners = newBanners;
      currentSlide = 0;

      renderSlides(banners);
      slides = document.querySelectorAll(".slide");

      if (slides.length > 0) {
        showSlide(0);
      }
    }

    if (slides.length > 1) {
      startAutoSlide();
    }
  } catch (err) {
    console.error("Gagal ambil banner:", err.message);
  }
}

function renderSlides(bannersData) {
  bannerContainer.innerHTML = "";
  if (!bannersData.length) return;

  bannersData.forEach((banner) => {
    const slide = document.createElement("div");
    slide.className =
      "slide absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-700";

    slide.style.backgroundImage = `url(${BASE_URL}${banner.gambar})`;

    if (banner.tautan) {
      slide.style.cursor = "pointer";
      slide.addEventListener("click", () => {
        window.open(banner.tautan, "_blank");
      });
    }

    bannerContainer.appendChild(slide);
  });
}

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.opacity = i === index ? "1" : "0";
  });

  if (bannerTitle && banners[index]) {
    bannerTitle.textContent = banners[index].judul;
  }
}

function nextSlide() {
  if (!slides.length) return;
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function startAutoSlide() {
  if (sliderInterval) return;
  sliderInterval = setInterval(nextSlide, 4000);
}

// INIT
loadBanners();
setInterval(loadBanners, 10000);

});
