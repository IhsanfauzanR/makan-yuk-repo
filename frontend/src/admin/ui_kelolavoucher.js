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

let activeVouchers = [];
let upcomingVouchers = [];
let expiredVouchers = [];

let currentTab = 'active';

function addVoucher() {
    const name = document.getElementById("voucherName").value;
    const status = document.getElementById("voucherStatus").value;

    if (!name) {
        alert("Nama voucher tidak boleh kosong!");
        return;
    }

    const newVoucher = { name: name };

    // Masukkan ke kategori yang sesuai
    if (status === "active") activeVouchers.push(newVoucher);
    if (status === "upcoming") upcomingVouchers.push(newVoucher);
    if (status === "expired") expiredVouchers.push(newVoucher);

    // Setelah tambah voucher, render ulang tab yang sedang dibuka
    renderVouchers();

    // Bersihkan input
    document.getElementById("voucherName").value = "";
}

function changeTab(tab) {
    currentTab = tab;
    document.getElementById("tabTitle").textContent = tab.charAt(0).toUpperCase() + tab.slice(1);
    renderVouchers();
}

function renderVouchers() {
    const list = document.getElementById("voucherList");
    list.innerHTML = "";

    let vouchersToShow = [];

    if (currentTab === "active") vouchersToShow = activeVouchers;
    if (currentTab === "upcoming") vouchersToShow = upcomingVouchers;
    if (currentTab === "expired") vouchersToShow = expiredVouchers;

    vouchersToShow.forEach(voucher => {
        const li = document.createElement("li");
        li.textContent = voucher.name;
        list.appendChild(li);
    });
}

document.getElementById("save-edit").addEventListener("click", () => {
  const updatedVoucher = {
    name: document.getElementById("edit-name").value,
    discount: document.getElementById("edit-discount").value,
    start: document.getElementById("edit-start").value,
    end: document.getElementById("edit-end").value
  };

  // Update tampilan
  if (updatedVoucher.name) document.getElementById("active-voucher-name").textContent = updatedVoucher.name;
  if (updatedVoucher.discount) document.getElementById("active-voucher-discount").textContent = updatedVoucher.discount;

  document.getElementById("active-voucher-date").textContent =
    `Valid ${updatedVoucher.start} to ${updatedVoucher.end} • Min purchase $50`;

  // ===============================
  // ⏺ SIMPAN KE LOCAL STORAGE
  // ===============================
  localStorage.setItem("activeVoucher", JSON.stringify(updatedVoucher));

  modalEdit.classList.add("hidden");
});

// ======================================
// 🔄 LOAD DATA DARI LOCAL STORAGE
// ======================================
const savedVoucher = JSON.parse(localStorage.getItem("activeVoucher"));

if (savedVoucher) {
  document.getElementById("active-voucher-name").textContent = savedVoucher.name;
  document.getElementById("active-voucher-discount").textContent = savedVoucher.discount;
  document.getElementById("active-voucher-date").textContent =
    `Valid ${savedVoucher.start} to ${savedVoucher.end} • Min purchase $50`;
}
