<<<<<<< HEAD
<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", () => {
  // =========================
  // POPUP
  // =========================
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

  // =========================
  // LOGIN BUTTON
  // =========================
  document.getElementById("loginBtn")?.addEventListener("click", () => {
    window.location.href = "/public/admin/login.html";
  });

  // =========================
  // ExploreMenuBtn
  // =========================
  const exploreBtn = document.getElementById("ExploreMenuBtn");
  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      window.location.href = "/public/user/menu_page.html";
    });
  }

  // =========================
  // HERO BANNER (API) + SLIDER
  // =========================
  const API_BASE_URL = "http://localhost:5000"; // sesuaikan port backend kamu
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

  async function fetchBanners() {
  try {
    if (!bannerContainer) return;

    const res = await fetch(`${API_BASE_URL}/banner/aktif`);
    const result = await res.json();
    if (!result.success) throw new Error(result.message || "API gagal");

    const newBanners = result.data || [];

    if (isBannerChanged(newBanners)) {
      banners = newBanners;
      currentSlide = 0;

      renderSlides(banners);
      slides = document.querySelectorAll(".slide");

      if (slides.length > 0) {
        showSlide(0);
      }
    }

    // start slider SEKALI SAJA
    if (slides.length > 1) {
      startAutoSlide();
    }
  } catch (err) {
    console.error("Gagal ambil banner:", err);
  }
}


  function renderSlides(bannersData) {
    bannerContainer.innerHTML = "";

    // kalau tidak ada banner aktif, jangan bikin slider
    if (!bannersData.length) return;

    bannersData.forEach((banner) => {
      const slide = document.createElement("div");
      slide.className =
        "slide absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-700";

      // gambar dari BE (path relatif)
      slide.style.backgroundImage = `url(${API_BASE_URL}${banner.gambar})`;

      // kalau ada tautan, jadikan klik-able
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

    // update judul sesuai banner aktif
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
    if (sliderInterval) return; // cegah interval ganda
    sliderInterval = setInterval(nextSlide, 4000);
    }

  // jalanin fetch banner
  fetchBanners();
  setInterval(fetchBanners, 10000);
=======
import { fetchBestSeller } from "../api/user.js";

document.addEventListener("DOMContentLoaded", () => {

=======
import { fetchActiveBanners } from "../api/user/bannerUser.js";
import { fetchBestSeller } from "../api/user/menuUser.js";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

document.addEventListener("DOMContentLoaded", () => {
>>>>>>> adjustment
  /* ================= POPUP ================= */
  const popupAd = document.getElementById("popup-ad");
  const closePopup = document.getElementById("close-popup");

<<<<<<< HEAD
  if (popupAd && !sessionStorage.getItem("visited")) {
    popupAd.classList.remove("opacity-0", "pointer-events-none");
    popupAd.querySelector("div").classList.remove("scale-95");
=======
  if (popupAd && closePopup && !sessionStorage.getItem("visited")) {
    popupAd.classList.remove("opacity-0", "pointer-events-none");
    popupAd.querySelector("div")?.classList.remove("scale-95");
>>>>>>> adjustment
    sessionStorage.setItem("visited", "true");
  }

  closePopup?.addEventListener("click", () => {
<<<<<<< HEAD
    popupAd.classList.add("opacity-0", "pointer-events-none");
    popupAd.querySelector("div").classList.add("scale-95");
  });

  popupAd?.addEventListener("click", (e) => {
    if (e.target === popupAd) closePopup.click();
=======
    popupAd?.classList.add("opacity-0", "pointer-events-none");
    popupAd?.querySelector("div")?.classList.add("scale-95");
  });

  popupAd?.addEventListener("click", (e) => {
    if (e.target === popupAd) closePopup?.click();
>>>>>>> adjustment
  });

  /* ================= NAV BUTTON ================= */
  document.getElementById("loginBtn")?.addEventListener("click", () => {
    window.location.href = "/public/admin/login.html";
  });

  document.getElementById("ExploreMenuBtn")?.addEventListener("click", () => {
    window.location.href = "/public/user/menu_page.html";
  });

<<<<<<< HEAD
  /* ================= HERO SLIDER ================= */
  let currentSlide = 0;
  const slides = document.querySelectorAll(".slide");

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.opacity = i === index ? "1" : "0";
    });
  }

  function nextSlide() {
    if (!slides.length) return;
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  if (slides.length) setInterval(nextSlide, 4000);
=======
/* ================= HERO BANNER ================= */
const bannerContainer = document.getElementById("banner-slides");
const bannerTitle = document.getElementById("banner-title");

let banners = [];
let slides = [];
let currentSlide = 0;
let sliderInterval = null;

//SLIDER CORE 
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

//INTERVAL CONTROL
function startAutoSlide() {
  if (sliderInterval) return; 
  sliderInterval = setInterval(nextSlide, 4000);
}

function resetSlider() {
  if (sliderInterval) {
    clearInterval(sliderInterval);
    sliderInterval = null;
  }
  currentSlide = 0;
}

// RENDER
function renderSlides(data) {
  bannerContainer.innerHTML = "";
  if (!data.length) return;

  data.forEach((banner) => {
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

//DATA CHANGE DETECTION
function isBannerChanged(newData) {
  if (newData.length !== banners.length) return true;
  return newData.some((b, i) => b.id !== banners[i]?.id);
}

//LOAD + SYNC
async function loadBanners() {
  try {
    if (!bannerContainer) return;

    const newBanners = await fetchActiveBanners();

    
    if (!isBannerChanged(newBanners)) return;

    banners = newBanners;

    resetSlider();
    renderSlides(banners);

    slides = document.querySelectorAll(".slide");

    if (slides.length > 0) {
      showSlide(0);
      if (slides.length > 1) startAutoSlide();
    }
  } catch (err) {
    console.error("Gagal load banner:", err);
  }
}
>>>>>>> adjustment

  /* ================= BEST SELLER ================= */
  const bestSellerList = document.getElementById("bestSellerList");

  async function renderBestSeller() {
    try {
      const data = await fetchBestSeller();
      bestSellerList.innerHTML = "";

      if (!data.length) {
        bestSellerList.innerHTML =
          "<p class='text-center col-span-full'>Belum ada menu favorit</p>";
        return;
      }

<<<<<<< HEAD
      data.forEach(menu => {
        const imageUrl = menu.media?.length
          ? `http://localhost:5000${menu.media[0].url}`
=======
      data.forEach((menu) => {
        const imageUrl = menu.media?.length
          ? `${BASE_URL}${menu.media[0].url}`
>>>>>>> adjustment
          : "/assets/default-menu.png";

        const card = document.createElement("div");
        card.className =
          "relative bg-white/50 dark:bg-black/20 rounded-xl shadow-md overflow-hidden";

        card.innerHTML = `
          <div class="absolute top-3 right-3 bg-primary text-white text-xs px-2 py-1 rounded-full">
            Favorite
          </div>
<<<<<<< HEAD

          <img src="${imageUrl}"
               alt="${menu.nama_menu}"
               class="aspect-video w-full object-cover">

=======
          <img src="${imageUrl}" class="aspect-video w-full object-cover">
>>>>>>> adjustment
          <div class="p-4">
            <p class="text-lg font-medium">${menu.nama_menu}</p>
            <p class="text-sm text-gray-600 dark:text-gray-300">
              ${menu.deskripsi ?? "-"}
            </p>
            <p class="text-base font-bold mt-2">
              Rp${Number(menu.harga).toLocaleString("id-ID")}
            </p>
          </div>
        `;

        bestSellerList.appendChild(card);
      });
<<<<<<< HEAD

    } catch (err) {
      console.error("Gagal memuat menu favorit:", err);
=======
    } catch (err) {
>>>>>>> adjustment
      bestSellerList.innerHTML =
        "<p class='text-center col-span-full text-red-500'>Gagal memuat data</p>";
    }
  }

<<<<<<< HEAD
  renderBestSeller();
>>>>>>> integrate-fe-be-jihan
=======
  async function loadFooterJam() {
    try {
      const res = await fetch(`${BASE_URL}/informasi`);
      const json = await res.json();

      if (!res.ok) throw new Error("Gagal memuat jam operasional");

      const jamEl = document.getElementById("footerJam");
      if (jamEl) {
        jamEl.textContent = json.data?.jam_buka
          ? json.data.jam_buka
          : "Jam operasional belum tersedia";
      }
    } catch (err) {
      console.error("Footer jam error:", err);
    }
  }

  /* ================= INIT ================= */
  loadBanners();
  renderBestSeller();
  setInterval(loadBanners, 10000);
  loadFooterJam();
>>>>>>> adjustment
});
