// ===============================
// POPUP IKLAN USER
// ===============================

// Ambil elemen popup
const popup = document.getElementById("popupIklan");
const popupImage = document.getElementById("popupImage");
const popupTitle = document.getElementById("popupTitle");
const popupClose = document.getElementById("popupClose");

// ===============================
// CONFIG
// ===============================
const BASE_URL =
    import.meta.env.VITE_API_BASE_URL;

// ===============================
// LOAD POPUP IKLAN
// ===============================
async function loadPopupIklan() {
    try {
        const res = await fetch(`${BASE_URL}/popupiklan`);
        const json = await res.json();

        if (!json.status || json.data.length === 0) return;

        // Ambil popup terbaru (atau pertama)
        const popupData = json.data[0];

        popupTitle.textContent = popupData.judul;
        popupImage.src = popupData.gambar ?
            `${BASE_URL}${popupData.gambar}` :
            "https://via.placeholder.com/600x400?text=Popup+Iklan";

        popup.classList.remove("hidden");
    } catch (err) {
        console.error("Gagal load popup iklan:", err);
    }
}

// ===============================
// CLOSE POPUP
// ===============================
popupClose.addEventListener("click", () => {
    popup.classList.add("hidden");
});

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadPopupIklan);