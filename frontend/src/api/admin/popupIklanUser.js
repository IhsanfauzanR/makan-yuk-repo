const API_URL = "http://localhost:3000/api/popup-iklan";

async function loadPopupIklanUser() {
  try {
    const res = await fetch(API_URL);
    const result = await res.json();

    if (!result.status) return;

    // ambil popup yang aktif
    const popupAktif = result.data.find(p => p.isAktif === true);
    if (!popupAktif) return;

    showPopup(popupAktif);
  } catch (err) {
    console.error("Gagal load popup iklan:", err);
  }
}

function showPopup(popup) {
  const overlay = document.createElement("div");
  overlay.className =
    "fixed inset-0 bg-black/50 flex items-center justify-center z-50";

  overlay.innerHTML = `
    <div class="bg-white rounded-xl shadow-lg max-w-md w-full relative p-4">
      <button id="closePopup"
        class="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl">
        ✕
      </button>

      <h3 class="text-xl font-bold mb-3 text-center">
        ${popup.judul}
      </h3>

      <img 
        src="${popup.gambar}" 
        alt="Popup Iklan"
        class="w-full rounded-lg object-cover"
      />
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("closePopup").onclick = () => {
    overlay.remove();
  };
}

document.addEventListener("DOMContentLoaded", loadPopupIklanUser);
