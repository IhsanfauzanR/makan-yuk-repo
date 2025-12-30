// ===============================
// CONFIG
// ===============================
const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/admin/popupiklan`;

function getToken() {
    return localStorage.getItem("adminToken");
}

// ===============================
// PROFILE DROPDOWN
// ===============================
const adminAvatar = document.getElementById("adminAvatar");
const profileDropdown = document.getElementById("profileDropdown");

adminAvatar.addEventListener("click", () => {
    profileDropdown.classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
    if (!adminAvatar.contains(e.target) && !profileDropdown.contains(e.target)) {
        profileDropdown.classList.add("hidden");
    }
});

// ===============================
// QR CODE GENERATOR
// ===============================
(function() {
    const inputUrl = document.getElementById("qrInputUrl");
    const btnGenerate = document.getElementById("generateQrBtn");
    const sizeInput = document.getElementById("qrSize");

    const canvasWrap = document.getElementById("qrCanvasWrap");
    const placeholder = document.getElementById("qrPlaceholder");
    const qrInfo = document.getElementById("qrInfo");

    const downloadPng = document.getElementById("downloadPng");
    const downloadSvg = document.getElementById("downloadSvg");

    function resetQR() {
        canvasWrap.innerHTML = "";
        canvasWrap.appendChild(placeholder);
        qrInfo.textContent = "QR Code will appear here";

        downloadPng.classList.add("opacity-50", "pointer-events-none");
        downloadSvg.classList.add("opacity-50", "pointer-events-none");
    }

    resetQR();

    btnGenerate.addEventListener("click", async() => {
        const url = inputUrl.value.trim();
        const size = parseInt(sizeInput.value) || 400;

        if (!url) return alert("Masukkan URL terlebih dahulu");

        qrInfo.textContent = "Generating...";
        canvasWrap.innerHTML = "<div class='text-gray-500'>Generating...</div>";

        try {
            const pngDataUrl = await QRCode.toDataURL(url, { width: size, margin: 1 });

            canvasWrap.innerHTML = `<img src="${pngDataUrl}" class="w-48 h-48"/>`;
            qrInfo.textContent = "QR Code generated successfully";

            downloadPng.href = pngDataUrl;
            downloadPng.download = "qrcode.png";
            downloadPng.classList.remove("opacity-50", "pointer-events-none");

            const svgText = await QRCode.toString(url, { type: "svg", width: size, margin: 1 });
            const svgEncoded = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgText);

            downloadSvg.href = svgEncoded;
            downloadSvg.download = "qrcode.svg";
            downloadSvg.classList.remove("opacity-50", "pointer-events-none");
        } catch {
            alert("Gagal membuat QR Code");
            resetQR();
        }
    });
})();

// ===============================
// POPUP IKLAN SYSTEM (API)
// ===============================
const popupList = document.getElementById("popupList");

// ===============================
// LOAD POPUP IKLAN
// ===============================
async function loadPopups() {
    try {
        const res = await fetch(BASE_URL, {
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        });
        const json = await res.json();

        if (!json.status) return;

        renderPopups(json.data);
    } catch (err) {
        console.error("Gagal load popup:", err);
    }
}

// ===============================
// RENDER POPUP LIST
// ===============================
function renderPopups(data) {
    popupList.innerHTML = "";

    data.forEach((popup) => {
        const item = document.createElement("div");
        item.className =
            "flex items-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg";

        item.innerHTML = `
      <img src="${popup.gambar}" 
           class="w-16 h-16 object-cover rounded-md mr-4" />

      <div class="flex-grow">
        <p class="font-semibold">${popup.judul}</p>
      </div>

      <label class="relative inline-flex items-center cursor-pointer mr-4">
        <input 
          type="checkbox" 
          class="toggle-active sr-only peer"
          data-id="${popup.id}"
          ${popup.isAktif ? "checked" : ""}>

        <div class="w-11 h-6 bg-gray-300 rounded-full transition
                    peer-checked:bg-primary
                    after:content-[''] 
                    after:absolute after:top-[2px] after:left-[2px] 
                    after:bg-white after:border-gray-300 after:border 
                    after:rounded-full after:h-5 after:w-5 after:transition-all
                    peer-checked:after:translate-x-full">
        </div>
      </label>

      <button 
        class="btn-delete p-2 text-red-500 hover:bg-red-100 rounded-full"
        data-id="${popup.id}">
        <span class="material-symbols-outlined">delete</span>
      </button>
    `;

        popupList.appendChild(item);
    });
}

// ===============================
// TOGGLE isAktif
// ===============================
popupList.addEventListener("change", async(e) => {
    if (!e.target.classList.contains("toggle-active")) return;

    const id = e.target.dataset.id;
    const isAktif = e.target.checked;

    try {
        await fetch(`${BASE_URL}/${id}/toggle`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            },
            body: JSON.stringify({ isAktif })
        });
    } catch (err) {
        console.error("Gagal update status:", err);
    }
});

// ===============================
// DELETE POPUP IKLAN
// ===============================
popupList.addEventListener("click", async(e) => {
    const btn = e.target.closest(".btn-delete");
    if (!btn) return;

    const id = btn.dataset.id;
    if (!confirm("Hapus pop up ini?")) return;

    try {
        await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${getToken()}`
            }
        });

        loadPopups();
    } catch (err) {
        console.error("Gagal hapus popup:", err);
    }
});

// ===============================
// TAMBAH POPUP IKLAN
// ===============================
const addModal = document.getElementById("addPopupModal");
const addTitle = document.getElementById("addTitle");
const addImageFile = document.getElementById("addImageFile");

document.getElementById("tambahPopUpIklan").onclick = () =>
    addModal.classList.remove("hidden");

document.getElementById("addCancel").onclick = () =>
    addModal.classList.add("hidden");

document.getElementById("addSave").onclick = async() => {
    if (!addTitle.value || !addImageFile.value)
        return alert("Judul & gambar wajib diisi");

    try {
        await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${getToken()}`
            },
            body: JSON.stringify({
                judul: addTitle.value,
                gambar: addImageFile.value,
                admin_id: 1
            })
        });

        addModal.classList.add("hidden");
        addTitle.value = "";
        addImageFile.value = "";

        loadPopups();
    } catch (err) {
        console.error("Gagal tambah popup:", err);
    }
};


// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadPopups);