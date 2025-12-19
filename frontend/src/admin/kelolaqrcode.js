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


// POPUP DATA SYSTEM
const popupList = document.getElementById("popupList");


// ➤ LOAD DATA dari localStorage atau pakai default
let popupData =
  JSON.parse(localStorage.getItem("popupList")) || [
    {
      title: "Summer Special",
      desc: "Grilled Chicken Promo",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcFY492Z3-NZrVPMx4ykiT5XYcO6cRo71cObZ53d4N4j3sSkxI2H7qRmb6ms2kFVaAR7aJO0hba5VscBJpdn07Hf9yHHmOJAvS5MFgZA7QndT0L3mHnPQhiwb9Cc73qZZshYlRUAUL3Z5EShv3S4aMYjDZdP49u0HHCNUcClzDJB3h42jfxqluSkRMXXpG22licHRYYVzWS8l5PJl2kltKFfZbiPzDSkgNZwzsVb5ZHT8bAHTwEuhURUUcELrXV0KQVPAffsen6hI",
      active: true
    },
    {
      title: "Healthy Bowls",
      desc: "New Salad Menu",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtoDdd1BnOyNhmEAnXGDvz7UavoP2D7GbFFvTuPIc-RSauxFX95hAtqSvswYYH7oIVccz_yC8SLlxJyzJHO_66o_QlfMOYTgCShsu4R35NTLDWAn4Sp7AdOOuEPc_jldSsvPhtyTK-66cTc5JUhcYVo2Hy_S5s59aBlhUx6oWyh4DQJbtH8e-zbdHp1lErw-oifmx2sw_ckCmtcJ-OxBKYGfiy6QUCN6k_ku17sDpcfVCj-JWcThx8or7k_OFOpkXkX6w6KtBgJSs",
      active: false
    }
  ];


// ➤ SIMPAN DATA
function savePopupData() {
  localStorage.setItem("popupList", JSON.stringify(popupData));
}


// RENDER POPUP LIST
function renderPopups() {
  popupList.innerHTML = "";

  popupData.forEach((popup, index) => {
    const item = document.createElement("div");
    item.className = "flex items-center p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg";

    item.innerHTML = `
      <img class="w-16 h-16 object-cover rounded-md mr-4" src="${popup.img}" />
      <div class="flex-grow">
        <p class="font-semibold">${popup.title}</p>
        <p class="text-sm text-gray-500">${popup.desc}</p>
      </div>

      <label class="relative inline-flex items-center cursor-pointer mr-4">
        <input 
          type="checkbox" 
          class="toggle-active sr-only peer"
          data-index="${index}"
          ${popup.active ? "checked" : ""}>
        
        <div class="w-11 h-6 bg-gray-300 rounded-full transition
                    peer-checked:bg-primary
                    after:content-[''] 
                    after:absolute after:top-[2px] after:left-[2px] 
                    after:bg-white after:border-gray-300 after:border 
                    after:rounded-full after:h-5 after:w-5 after:transition-all
                    peer-checked:after:translate-x-full">
        </div>
      </label>

      <button class="btn-edit p-2 text-gray-600 hover:bg-gray-200 rounded-full" data-index="${index}">
        <span class="material-symbols-outlined">edit</span>
      </button>

      <button class="btn-delete p-2 text-red-500 hover:bg-red-100 rounded-full" data-index="${index}">
        <span class="material-symbols-outlined">delete</span>
      </button>
    `;

    popupList.appendChild(item);
  });
}

renderPopups();


// TAMBAH POPUP
const addModal = document.getElementById("addPopupModal");
const addTitle = document.getElementById("addTitle");
const addDesc = document.getElementById("addDesc");
const addImageFile = document.getElementById("addImageFile");

document.getElementById("tambahPopUpIklan").onclick = () => {
  addModal.classList.remove("hidden");
};

document.getElementById("addCancel").onclick = () => {
  addModal.classList.add("hidden");
};

document.getElementById("addSave").onclick = async () => {
  if (!addTitle.value || !addDesc.value || addImageFile.files.length === 0)
    return alert("Semua field wajib diisi!");

  const file = addImageFile.files[0];
  const base64 = await convertFileToBase64(file);

  popupData.push({
    title: addTitle.value,
    desc: addDesc.value,
    img: base64,
    active: false
  });

  savePopupData();
  renderPopups();
  addModal.classList.add("hidden");

  addTitle.value = "";
  addDesc.value = "";
  addImageFile.value = "";
};


// HAPUS & TOGGLE
popupList.addEventListener("change", (e) => {
  if (e.target.classList.contains("toggle-active")) {
    const index = e.target.dataset.index;
    popupData[index].active = e.target.checked;
    savePopupData();
  }
});

popupList.addEventListener("click", (e) => {
  if (e.target.closest(".btn-delete")) {
    const i = e.target.closest(".btn-delete").dataset.index;
    if (confirm("Hapus popup ini?")) {
      popupData.splice(i, 1);
      savePopupData();
      renderPopups();
    }
  }
});


// EDIT POPUP
const editModal = document.getElementById("editPopupModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");

let editingIndex = null;

popupList.addEventListener("click", (e) => {
  if (e.target.closest(".btn-edit")) {
    editingIndex = e.target.closest(".btn-edit").dataset.index;

    modalTitle.value = popupData[editingIndex].title;
    modalDesc.value = popupData[editingIndex].desc;

    editModal.classList.remove("hidden");
  }
});

document.getElementById("modalCancel").onclick = () =>
  editModal.classList.add("hidden");

document.getElementById("modalSave").onclick = () => {
  popupData[editingIndex].title = modalTitle.value;
  popupData[editingIndex].desc = modalDesc.value;

  savePopupData();
  renderPopups();
  editModal.classList.add("hidden");
};


// FILE TO BASE64
function convertFileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
