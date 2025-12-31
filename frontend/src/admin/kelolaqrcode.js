import {
  fetchPopupIklanApi,
  createPopupIklanApi,
  updatePopupIklanApi,
  deletePopupIklanApi
} from "../api/admin/popupIklanAdmin.js";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// PROFILE DROPDOWN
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


// QR CODE GENERATOR
(function () {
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

  btnGenerate.addEventListener("click", async () => {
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
    } catch (err) {
      alert("Gagal membuat QR Code");
      resetQR();
    }
  });
})();

// ===============================
// POPUP IKLAN SYSTEM
// ===============================
const popupList = document.getElementById("popupList");

// LOAD POPUP IKLAN
async function loadPopupIklan() {
  try {
    const data = await fetchPopupIklanApi();
    renderPopupIklan(data);
  } catch (err) {
    console.error(err);
    alert("Gagal memuat popup iklan");
  }
}

let editingPopupId = null;
// RENDER POPUP
function renderPopupIklan(popups) {
  popupList.innerHTML = "";

  popups.forEach((popup) => {
    const item = document.createElement("div");
    item.className =
      "flex items-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg";
    item.dataset.id = popup.id;

    const imageUrl = `${API_BASE_URL}${popup.gambar}`;

    item.innerHTML = `
      <img class="w-16 h-16 object-cover rounded-md mr-4" src="${imageUrl}" />

      <div class="flex-grow">
        <p class="font-semibold">${popup.judul}</p>
        <p class="text-sm text-gray-500">${popup.deskripsi ?? "-"}</p>
      </div>

      <label class="relative inline-flex items-center cursor-pointer mr-4">
        <input
          type="checkbox"
          class="toggle-active sr-only peer"
          ${popup.isAktif ? "checked" : ""}
        />
        <div class="w-11 h-6 bg-gray-300 rounded-full transition
                    peer-checked:bg-primary
                    after:content-['']
                    after:absolute after:top-[2px] after:left-[2px]
                    after:bg-white after:border-gray-300 after:border
                    after:rounded-full after:h-5 after:w-5 after:transition-all
                    peer-checked:after:translate-x-full">
        </div>
      </label>

      <button class="btn-edit p-2 text-gray-600 hover:bg-gray-200 rounded-full mr-2">
        <span class="material-symbols-outlined">edit</span>
      </button>
      <button class="btn-delete p-2 text-red-500 hover:bg-red-100 rounded-full">
        <span class="material-symbols-outlined">delete</span>
      </button>
    `;

    // TOGGLE AKTIF
    const toggle = item.querySelector(".toggle-active");
    toggle.addEventListener("change", async () => {
      try {
        await updatePopupIklanApi(popup.id, { isAktif: toggle.checked });
        await loadPopupIklan(); // refresh
      } catch (err) {
        console.error(err);
        alert(err.message);
        toggle.checked = !toggle.checked;
      }
    });

    // EDIT POPUP
    item.querySelector(".btn-edit").addEventListener("click", () => {
      editingPopupId = popup.id;

      addTitle.value = popup.judul;
      addDesc.value = popup.deskripsi ?? "";

      // gambar tidak boleh diedit
      addImageFile.value = "";

      addModal.classList.remove("hidden");
    });

    // DELETE POPUP
    item.querySelector(".btn-delete").addEventListener("click", async () => {
      if (!confirm("Hapus popup ini?")) return;

      try {
        await deletePopupIklanApi(popup.id);
        item.remove();
      } catch (err) {
        console.error(err);
        alert(err.message);
      }
    });

    popupList.appendChild(item);
  });
}

// ===============================
// TAMBAH POPUP IKLAN
// ===============================
const addModal = document.getElementById("addPopupModal");
const addTitle = document.getElementById("addTitle");
const addDesc = document.getElementById("addDesc");
const addImageFile = document.getElementById("addImageFile");

document.getElementById("tambahPopUpIklan").onclick = () => {
  addModal.classList.remove("hidden");
};

document.getElementById("addCancel").onclick = () => {
  editingPopupId = null;
  addModal.classList.add("hidden");
};

document.getElementById("addSave").onclick = async () => {
  if (!addTitle.value) {
    alert("Judul wajib diisi");
    return;
  }

  try {
    // ===============================
    // MODE EDIT
    // ===============================
    if (editingPopupId) {
      const formData = new FormData();
      formData.append("judul", addTitle.value);
      formData.append("deskripsi", addDesc.value);

      // JIKA ADMIN UPLOAD GAMBAR BARU
      if (addImageFile.files.length) {
        formData.append("gambar", addImageFile.files[0]);
      }

      await updatePopupIklanApi(editingPopupId, formData);

    // ===============================
    // MODE TAMBAH
    // ===============================
    } else {
      if (!addImageFile.files.length) {
        alert("Gambar wajib diisi");
        return;
      }

      const formData = new FormData();
      formData.append("judul", addTitle.value);
      formData.append("deskripsi", addDesc.value);
      formData.append("gambar", addImageFile.files[0]);
      formData.append("isAktif", false);

      await createPopupIklanApi(formData);
    }

    // ===============================
    // RESET STATE
    // ===============================
    editingPopupId = null;
    addModal.classList.add("hidden");
    addTitle.value = "";
    addDesc.value = "";
    addImageFile.value = "";

    loadPopupIklan();

  } catch (err) {
    console.error(err);
    alert(err.message);
  }
};



document.addEventListener("DOMContentLoaded", () => {
  loadPopupIklan();
});
