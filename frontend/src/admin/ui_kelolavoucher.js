// TAB SWITCH SYSTEM
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

// Set tab pertama sebagai aktif di awal
tabButtons[0].classList.add("border-primary", "text-primary", "font-bold");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const tabTarget = btn.getAttribute("data-tab");

    tabButtons.forEach(b => {
      b.classList.remove("border-primary", "text-primary", "font-bold");
      b.classList.add("border-transparent", "text-[#897561]");
    });

    btn.classList.remove("border-transparent", "text-[#897561]");
    btn.classList.add("border-primary", "text-primary", "font-bold");

    tabContents.forEach(content => content.classList.add("hidden"));

    document.querySelector(`.tab-content[data-content="${tabTarget}"]`)
      .classList.remove("hidden");
  });
});



// MODAL LOGIC
const btnEdit = document.getElementById("btn-edit");
const btnUpcomingDetails = document.getElementById("btn-upcoming-details");
const btnExpiredDetails = document.getElementById("btn-expired-details");

const modalEdit = document.getElementById("modal-edit");
const modalDetails = document.getElementById("modal-details");

const closeEdit = document.getElementById("close-edit");
const closeDetails = document.getElementById("close-details");

btnEdit?.addEventListener("click", () => modalEdit.classList.remove("hidden"));
btnUpcomingDetails?.addEventListener("click", () => modalDetails.classList.remove("hidden"));
btnExpiredDetails?.addEventListener("click", () => modalDetails.classList.remove("hidden"));

closeEdit.addEventListener("click", () => modalEdit.classList.add("hidden"));
closeDetails.addEventListener("click", () => modalDetails.classList.add("hidden"));

// AVATAR DROPDOWN LOGIC
const adminAvatar = document.getElementById("adminAvatar");
const profileDropdown = document.getElementById("profileDropdown");

adminAvatar.addEventListener("click", () => {
  profileDropdown.classList.toggle("hidden");
});

// Jika klik di luar dropdown 
document.addEventListener("click", (e) => {
  if (!adminAvatar.contains(e.target) && !profileDropdown.contains(e.target)) {
    profileDropdown.classList.add("hidden");
  }
});


// SAVE EDIT HANDLER
document.getElementById("save-edit").addEventListener("click", () => {
  const updatedVoucher = {
    name: document.getElementById("edit-name").value,
    discount: document.getElementById("edit-discount").value,
    start: document.getElementById("edit-start").value,
    end: document.getElementById("edit-end").value
  };

  if (updatedVoucher.name) document.getElementById("active-voucher-name").textContent = updatedVoucher.name;
  if (updatedVoucher.discount) document.getElementById("active-voucher-discount").textContent = updatedVoucher.discount;

  document.getElementById("active-voucher-date").textContent =
    `Valid ${updatedVoucher.start} to ${updatedVoucher.end} • Min purchase $50`;

  modalEdit.classList.add("hidden");
});

// ====== OPEN EDIT MODAL ======
document.getElementById("btn-edit")?.addEventListener("click", () => {
  document.getElementById("modal-edit").classList.remove("hidden");
});

// ====== CLOSE EDIT MODAL ======
document.getElementById("close-edit")?.addEventListener("click", () => {
  document.getElementById("modal-edit").classList.add("hidden");
});

document.getElementById("save-edit")?.addEventListener("click", () => {
  const name = document.getElementById("edit-name").value;
  const discount = document.getElementById("edit-discount").value;
  const start = document.getElementById("edit-start").value;
  const end = document.getElementById("edit-end").value;

  // ==== SIMPAN KE localStorage ====
  const voucherData = {
    name: name,
    discount: discount,
    start: start,
    end: end
  };

  localStorage.setItem("voucherActive", JSON.stringify(voucherData));

  // ==== UPDATE TAMPILAN ====
  updateActiveVoucher(voucherData);

  document.getElementById("modal-edit").classList.add("hidden");
  alert("Voucher berhasil disimpan!");
});

function updateActiveVoucher(data) {
  document.getElementById("active-name").textContent = data.name;
  document.getElementById("active-discount").textContent = data.discount;
  document.getElementById("active-period").textContent =
    `Valid ${data.start} to ${data.end}`;
}
// ==== LOAD DATA SAAT HALAMAN DIBUKA ====
document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("voucherActive");

  if (saved) {
    const data = JSON.parse(saved);
    updateActiveVoucher(data);
  }
});
