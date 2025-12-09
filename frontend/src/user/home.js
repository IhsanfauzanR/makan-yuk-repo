const popupAd = document.getElementById("popup-ad");
const closePopupButton = document.getElementById("close-popup");

// Show popup on first visit
if (popupAd && closePopupButton) {
  if (!sessionStorage.getItem("visited")) {
    popupAd.classList.remove("opacity-0", "pointer-events-none");
    popupAd.querySelector("div")?.classList.remove("scale-95");
    sessionStorage.setItem("visited", "true");
  } else {
    popupAd.classList.add("opacity-0", "pointer-events-none");
  }

  // Close popup
  closePopupButton.addEventListener("click", () => {
    popupAd.classList.add("opacity-0");
    popupAd.querySelector("div")?.classList.add("scale-95");

    setTimeout(() => {
      popupAd.classList.add("pointer-events-none");
    }, 300);
  });

  // Close when clicking outside
  popupAd.addEventListener("click", (e) => {
    if (e.target === popupAd) {
      closePopupButton.click();
    }
  });
}

// =========================
// NAVIGASI BUTTON
// =========================

// Tombol Login Admin
document.getElementById("loginBtn")?.addEventListener("click", () => {
  window.location.href = "/public/admin/login.html"; 
});

// Tombol Explore Menu
document.getElementById("ExploreMenuBtn")?.addEventListener("click", () => {
  window.location.href = "/public/user/menu_page.html"; 
});
