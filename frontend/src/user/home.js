import { fetchBestSeller } from "../api/user.js";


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

    // ===== BEST SELLER FROM DATABASE =====
const bestSellerList = document.getElementById("bestSellerList");

async function renderBestSeller() {
  try {
    const data = await fetchBestSeller();
    bestSellerList.innerHTML = "";

    if (!data.length) {
      bestSellerList.innerHTML =
        "<p class='text-center col-span-full'>Belum ada menu best seller</p>";
      return;
    }

    data.forEach(menu => {
      const card = document.createElement("div");
      card.className =
        "relative bg-white/50 dark:bg-black/20 rounded-xl shadow-md overflow-hidden";

      card.innerHTML = `
        <div class="absolute top-3 right-3 bg-primary text-white text-xs px-2 py-1 rounded-full">
          Favorite
        </div>

        <img src="${menu.gambar}"
             alt="${menu.nama_menu}"
             class="aspect-video w-full object-cover">

        <div class="p-4">
          <p class="text-lg font-medium">${menu.nama_menu}</p>
          <p class="text-sm text-gray-600 dark:text-gray-300">
            ${menu.deskripsi}
          </p>
          <p class="text-base font-bold mt-2">
            Rp${Number(menu.harga).toLocaleString("id-ID")}
          </p>
        </div>
      `;

      bestSellerList.appendChild(card);
    });
  } catch (err) {
    console.error("Gagal memuat best seller:", err);
    bestSellerList.innerHTML =
      "<p class='text-center col-span-full text-red-500'>Gagal memuat data</p>";
  }
}

//  PANGGIL FUNGSI
renderBestSeller();

});
