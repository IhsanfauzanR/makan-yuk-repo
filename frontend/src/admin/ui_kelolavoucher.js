// ===============================
// TAB SWITCH SYSTEM
// ===============================
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons[0].classList.add("border-primary", "text-primary", "font-bold");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const tabTarget = btn.getAttribute("data-tab");

    tabButtons.forEach(b => {
      b.classList.remove("border-primary", "text-primary", "font-bold");
      b.classList.add("border-transparent", "text-[#897561]");
    });

    btn.classList.add("border-primary", "text-primary", "font-bold");

    tabContents.forEach(content => content.classList.add("hidden"));
    document
      .querySelector(`.tab-content[data-content="${tabTarget}"]`)
      .classList.remove("hidden");
  });
});


// ===============================
// AVATAR DROPDOWN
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
// MODAL EDIT (VOUCHER DEFAULT)
// ===============================
const modalEdit = document.getElementById("modal-edit");
const btnEdit = document.getElementById("btn-edit");
const closeEdit = document.getElementById("close-edit");

btnEdit?.addEventListener("click", () => modalEdit.classList.remove("hidden"));
closeEdit?.addEventListener("click", () => modalEdit.classList.add("hidden"));

document.getElementById("save-edit").addEventListener("click", () => {
  const data = {
    name: document.getElementById("edit-name").value,
    discount: document.getElementById("edit-discount").value,
    start: document.getElementById("edit-start").value,
    end: document.getElementById("edit-end").value,
  };

  if (data.name)
    document.getElementById("active-voucher-name").textContent = data.name;
  if (data.discount)
    document.getElementById("active-voucher-discount").textContent = data.discount;

  document.getElementById("active-voucher-date").textContent =
    `Valid ${data.start} to ${data.end} • Min purchase $50`;

  localStorage.setItem("activeVoucher", JSON.stringify(data));
  modalEdit.classList.add("hidden");
});

const savedVoucher = JSON.parse(localStorage.getItem("activeVoucher"));
if (savedVoucher) {
  document.getElementById("active-voucher-name").textContent = savedVoucher.name;
  document.getElementById("active-voucher-discount").textContent = savedVoucher.discount;
  document.getElementById("active-voucher-date").textContent =
    `Valid ${savedVoucher.start} to ${savedVoucher.end} • Min purchase $50`;
}


// ===============================
// MODAL TAMBAH VOUCHER
// ===============================
const btnAddVoucher = document.getElementById("btnAddVoucher");
const modalAddVoucher = document.getElementById("modalAddVoucher");
const cancelAdd = document.getElementById("cancelAdd");
const saveAdd = document.getElementById("saveAdd");

btnAddVoucher.addEventListener("click", () => {
  modalAddVoucher.classList.remove("hidden");
});

cancelAdd.addEventListener("click", () => {
  modalAddVoucher.classList.add("hidden");
});


// ===============================
// CREATE VOUCHER (CARD STYLE)
// ===============================
saveAdd.addEventListener("click", () => {
  const name = document.getElementById("newName").value;
  const promo = document.getElementById("newPromo").value;
  const start = document.getElementById("newStart").value;
  const end = document.getElementById("newEnd").value;
  const status = document.getElementById("newStatus").value;

  if (!name || !promo || !start || !end) {
    alert("Lengkapi semua data voucher!");
    return;
  }

  const statusColor = {
    active: "bg-green-500",
    upcoming: "bg-orange-400",
    expired: "bg-gray-400"
  };

  const card = `
<div class="p-4 voucher-card">
  <div class="flex bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">

    <!-- IMAGE -->
    <div class="w-48 h-36 bg-cover bg-center"
      style="background-image:url('${imageBase64 || "https://via.placeholder.com/400x300"}')">
    </div>

    <!-- CONTENT -->
    <div class="flex-1 p-4 relative">
      <div class="flex items-center gap-2 mb-1">
        <span class="w-2.5 h-2.5 rounded-full ${statusColor[status]}"></span>
        <span class="text-sm capitalize text-gray-600">${status}</span>
      </div>

      <h3 class="text-lg font-bold">${name}</h3>
      <p class="text-primary font-bold">${promo}</p>
      <p class="text-sm text-gray-500">
        Valid ${start} to ${end} • Min purchase $50
      </p>

      <button
        class="edit-generated absolute right-4 top-1/2 -translate-y-1/2 px-5 py-2 bg-[#2C3E50] text-white rounded-full text-sm">
        Edit
      </button>
    </div>

  </div>
</div>
`;


  document
    .querySelector(`.tab-content[data-content="${status}"]`)
    .insertAdjacentHTML("beforeend", card);

  document.querySelector(`.tab-btn[data-tab="${status}"]`).click();

  document.getElementById("newName").value = "";
  document.getElementById("newPromo").value = "";
  document.getElementById("newStart").value = "";
  document.getElementById("newEnd").value = "";
  document.getElementById("newStatus").value = "active";

  modalAddVoucher.classList.add("hidden");
});


// ===============================
// EDIT VOUCHER BARU (DYNAMIC) - LENGKAP
// ===============================
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("edit-generated")) {
    const card = e.target.closest(".voucher-card");
    const nameEl = card.querySelector("h3.text-lg.font-bold");
    const promoEl = card.querySelector(".text-primary");
    const dateEl = card.querySelector("p.text-sm.text-gray-500");
    const statusDot = card.querySelector("span.w-2.5");
    const cardImage = card.querySelector("div.w-48"); // div image

    // Set modal edit
    document.getElementById("edit-name").value = nameEl.textContent;
    document.getElementById("edit-discount").value = promoEl.textContent;

    const dateText = dateEl.textContent.match(/\d{4}-\d{2}-\d{2}/g) || [];
    document.getElementById("edit-start").value = dateText[0] || "";
    document.getElementById("edit-end").value = dateText[1] || "";

    // Set status
    const currentStatus = statusDot.classList.contains("bg-green-500") ? "active"
      : statusDot.classList.contains("bg-orange-400") ? "upcoming" : "expired";
    document.getElementById("edit-status").value = currentStatus;

    modalEdit.classList.remove("hidden");

    // Upload gambar baru
    let editImageBase64 = "";
    const editImageInput = document.getElementById("edit-image");
    editImageInput.addEventListener("change", function () {
      const file = this.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = e => editImageBase64 = e.target.result;
      reader.readAsDataURL(file);
    });

    // Hapus listener lama sebelum menambahkan baru
    const saveBtn = document.getElementById("save-edit");
    const newSave = saveBtn.cloneNode(true);
    saveBtn.parentNode.replaceChild(newSave, saveBtn);

    newSave.addEventListener("click", () => {
      nameEl.textContent = document.getElementById("edit-name").value;
      promoEl.textContent = document.getElementById("edit-discount").value;
      const start = document.getElementById("edit-start").value;
      const end = document.getElementById("edit-end").value;
      const newStatus = document.getElementById("edit-status").value;

      // Update tanggal
      if (newStatus === "expired") {
        dateEl.textContent = `Expired on ${end}`;
      } else {
        dateEl.textContent = `Valid ${start} to ${end} • Min purchase $50`;
      }

      // Update dot color & status text
      const statusColor = { active: "bg-green-500", upcoming: "bg-orange-400", expired: "bg-gray-400" };
      statusDot.className = `w-2.5 h-2.5 rounded-full ${statusColor[newStatus]}`;
      card.querySelector("span.text-sm").textContent = newStatus;

      // Update image jika diganti
      if (editImageBase64) {
        cardImage.style.backgroundImage = `url('${editImageBase64}')`;
      }

      // Pindahkan card ke tab sesuai status baru
      document.querySelector(`.tab-content[data-content="${newStatus}"]`).appendChild(card);

      modalEdit.classList.add("hidden");
    });
  }
});


// ==============================
// VIEW DETAILS (UPCOMING & EXPIRED)
// ==============================

const btnUpcomingDetails = document.getElementById("btn-upcoming-details");
const btnExpiredDetails = document.getElementById("btn-expired-details");
const modalDetails = document.getElementById("modal-details");
const closeDetails = document.getElementById("close-details");

// Upcoming → buka modal
if (btnUpcomingDetails) {
  btnUpcomingDetails.addEventListener("click", () => {
    modalDetails.classList.remove("hidden");
  });
}

// Expired → buka modal
if (btnExpiredDetails) {
  btnExpiredDetails.addEventListener("click", () => {
    modalDetails.classList.remove("hidden");
  });
}

// Close modal
closeDetails.addEventListener("click", () => {
  modalDetails.classList.add("hidden");
});

// Klik background hitam → tutup modal
modalDetails.addEventListener("click", (e) => {
  if (e.target === modalDetails) {
    modalDetails.classList.add("hidden");
  }
});

// ==============================
// UPLOAD IMAGE (LOCAL)
// ==============================

const newImage = document.getElementById("newImage");
let imageBase64 = "";

// Convert image → Base64
newImage?.addEventListener("change", function () {
  const file = this.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    imageBase64 = e.target.result;
  };
  reader.readAsDataURL(file);
});

const voucher = {
  id: Date.now(),
  name: newName.value,
  promo: newPromo.value,
  start: newStart.value,
  end: newEnd.value,
  status: newStatus.value,
  image: imageBase64 // ⬅️ TAMBAHAN
};

const imageUrl = v.image || 
  "https://via.placeholder.com/300x300?text=Voucher";

block.innerHTML = `
  <div class="w-full bg-center bg-cover aspect-video rounded-lg mb-3"
    style="background-image:url('${imageUrl}')"></div>

  <p class="text-lg font-bold">${v.name}</p>
  <p class="text-primary text-sm">${v.promo}</p>
  <p class="text-xs text-[#897561]">Valid: ${v.start} → ${v.end}</p>
`;
