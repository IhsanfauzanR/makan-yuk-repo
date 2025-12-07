const popupAd = document.getElementById("popup-ad");
const closePopup = document.getElementById("close-popup");

// POPUP muncul
if (!sessionStorage.getItem("visited")) {
    popupAd.classList.remove("opacity-0", "pointer-events-none");
    popupAd.querySelector("div").classList.remove("scale-95");
    sessionStorage.setItem("visited", "true");
}

// Tombol close
closePopup.addEventListener("click", () => {
    popupAd.classList.add("opacity-0", "pointer-events-none");
    popupAd.querySelector("div").classList.add("scale-95");
});

// Klik luar popup menutup
popupAd.addEventListener("click", (e) => {
    if (e.target === popupAd) {
        closePopup.click();
    }
});

document.getElementById("ExploreMenuBtn").addEventListener("click", () => {
    window.location.href = "menu_page.html";
});

