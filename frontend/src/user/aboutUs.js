const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// =====================
// HERO SLIDER
// =====================
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.opacity = i === index ? "1" : "0";
    });
  }

  showSlide(currentSlide);

  setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 4000);
}

// =====================
// LOAD ABOUT US DATA
// =====================
async function loadAboutUs() {
  try {
    const res = await fetch(`${API_BASE_URL}/informasi`);
    const json = await res.json();

    if (!res.ok) {
      throw new Error(json.error || "Gagal memuat informasi");
    }

    const data = json.data;

    // === LOGO (gambar kiri / latar belakang section)
    const logoImg = document.getElementById("aboutLogoImg");
    if (logoImg && data.logo) {
      logoImg.src = `${API_BASE_URL}${data.logo}`;
      logoImg.alt = "Logo MakanYuk";
    }

    // === FAVICON (gambar di section visi & misi)
    const favIconImg = document.getElementById("aboutFavIconImg");
    if (favIconImg && data.fav_icon) {
      favIconImg.src = `${API_BASE_URL}${data.fav_icon}`;
      favIconImg.alt = "Ikon MakanYuk";
    }

    // === JAM OPERASIONAL
    const jamEl = document.getElementById("aboutJam");
    if (jamEl) {
      jamEl.textContent = data.jam_buka
        ? `Jam Operasional: ${data.jam_buka}`
        : "Jam operasional belum tersedia";
    }

    // === VISI
    const visiEl = document.getElementById("aboutVisi");
    if (visiEl) {
      visiEl.textContent = data.visi || "-";
    }

    // === LATAR BELAKANG
    const latarEl = document.getElementById("aboutLatar");
    if (latarEl) {
      latarEl.textContent = data.latar_belakang || "-";
    }

    // === MISI (support multiline dari DB)
    const misiEl = document.getElementById("aboutMisi");
    if (misiEl) {
      misiEl.textContent = data.misi || "-";
    }

  } catch (err) {
    console.error("Gagal memuat About Us:", err);
  }
}
console.log("USER ABOUT US JS LOADED");

// =====================
// INIT
// =====================
document.addEventListener("DOMContentLoaded", loadAboutUs);
