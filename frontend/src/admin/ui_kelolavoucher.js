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
  <div class="p-4 @container voucher-card">
    <div class="flex flex-col @xl:flex-row bg-white dark:bg-background-dark/50 rounded-lg shadow hover:shadow-lg transition">

      <div class="w-full @xl:w-1/3 bg-cover aspect-video rounded-lg"
        style="background-image:url('https://via.placeholder.com/600x400')"></div>

      <div class="relative flex-1 p-4">
        <div class="flex items-center gap-2">
          <div class="w-2.5 h-2.5 rounded-full ${statusColor[status]}"></div>
          <p class="text-sm capitalize">${status}</p>
        </div>

        <p class="text-lg font-bold">${name}</p>
        <p class="text-primary font-bold">${promo}</p>
        <p class="text-sm text-gray-500">
          Valid ${start} to ${end}
        </p>

        <button class="edit-generated absolute right-4 bottom-4 px-4 py-1.5 bg-primary text-white text-sm rounded-full">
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
// EDIT VOUCHER BARU (DYNAMIC)
// ===============================
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("edit-generated")) {
    const card = e.target.closest(".voucher-card");

    document.getElementById("edit-name").value =
      card.querySelector("p.text-lg").textContent;

    document.getElementById("edit-discount").value =
      card.querySelector(".text-primary").textContent;

    modalEdit.classList.remove("hidden");

    document.getElementById("save-edit").onclick = () => {
      card.querySelector("p.text-lg").textContent =
        document.getElementById("edit-name").value;

      card.querySelector(".text-primary").textContent =
        document.getElementById("edit-discount").value;

      modalEdit.classList.add("hidden");
    };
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
