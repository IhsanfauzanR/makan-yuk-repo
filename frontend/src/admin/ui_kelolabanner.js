
//ELEMENTS

const inputTitle = document.getElementById("inputTitle");
const inputDesc = document.getElementById("inputDesc");
const inputLink = document.getElementById("inputLink");
const bannerFile = document.getElementById("bannerFile");

const previewTitle = document.getElementById("previewTitle");
const previewDesc = document.getElementById("previewDesc");
const previewImage = document.getElementById("previewImage");

const activeTbody = document.querySelector('tbody[data-content="active"]');
const archiveTbody = document.querySelector('tbody[data-content="archive"]');

const btnChooseFile = document.getElementById("btnChooseFile");
const btnSave = document.getElementById("btnSave");
const btnPublish = document.getElementById("btnPublish");
const btnCancel = document.getElementById("btnCancel");

// =====================
// AVATAR DROPDOWN LOGIC
// =====================
const adminAvatar = document.getElementById("adminAvatar");
const profileDropdown = document.getElementById("profileDropdown");

adminAvatar.addEventListener("click", (e) => {
  e.stopPropagation(); // agar tidak langsung tertutup oleh click document
  profileDropdown.classList.toggle("hidden");
});

// klik di luar dropdown -> dropdown tertutup
document.addEventListener("click", (e) => {
  if (!profileDropdown.contains(e.target)) {
    profileDropdown.classList.add("hidden");
  }
});



// PREVIEW UPDATE

inputTitle.addEventListener("input", () => {
  previewTitle.textContent = inputTitle.value || "Judul Banner";
});

inputDesc.addEventListener("input", () => {
  previewDesc.textContent = inputDesc.value || "Deskripsi banner akan tampil di sini.";
});

btnChooseFile.addEventListener("click", () => bannerFile.click());

bannerFile.addEventListener("change", () => {
  const file = bannerFile.files[0];
  if (!file) return;

  const url = URL.createObjectURL(file);
  previewImage.style.backgroundImage = `url('${url}')`;
});


//   TAB SWITCHING

const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

function activateTab(name) {
  tabs.forEach(t => {
    if (t.dataset.tab === name) {
      t.classList.add("border-primary", "text-primary", "font-bold");
      t.classList.remove("border-transparent", "text-[#896961]");
    } else {
      t.classList.add("border-transparent", "text-[#896961]");
      t.classList.remove("border-primary", "text-primary", "font-bold");
    }
  });

  contents.forEach(c => {
    c.style.display = (c.dataset.content === name) ? "table-row-group" : "none";
  });
}


tabs.forEach(tab => {
  tab.addEventListener("click", () => activateTab(tab.dataset.tab));
});

activateTab("active");

//   ADD BANNER

function addBanner(type) {
  const title = inputTitle.value.trim();
  const desc = inputDesc.value.trim();
  const link = inputLink.value.trim() || "#";
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;

  if (!title || !desc || !start || !end) {
    alert("Lengkapi semua field!");
    return;
  }

  const bgImage = previewImage.style.backgroundImage;

  const tr = document.createElement("tr");
  tr.className = "border-t border-border-light dark:border-border-dark";

  tr.innerHTML = `
    <td class="px-4 py-2">
      <div 
        class="bg-center bg-cover rounded-lg w-10 h-10" 
        style="background-image: ${bgImage};">
      </div>
    </td>

    <td class="px-4 py-2 text-sm">${title}</td>

    <td class="px-4 py-2 text-sm">${start} - ${end}</td>

    <td class="px-4 py-2">
      <span class="min-w-[84px] rounded-full px-4 py-1 text-sm ${type === "active"
      ? "bg-green-100 text-green-800"
      : "bg-gray-200 text-gray-800"
    }">
        ${type === "active" ? "Aktif" : "Arsip"}
      </span>
    </td>

    <td class="px-4 py-2 text-sm font-bold">
      <a href="${link}" target="_blank" class="hover:text-primary">Lihat</a>
    </td>
  `;

  if (type === "active") activeTbody.appendChild(tr);
  else archiveTbody.appendChild(tr);

  resetForm();
}

//  BUTTON ACTIONS

btnSave.addEventListener("click", () => addBanner("archive"));
btnPublish.addEventListener("click", () => addBanner("active"));
btnCancel.addEventListener("click", resetForm);


//RESET FORM

function resetForm() {
  inputTitle.value = "";
  inputDesc.value = "";
  inputLink.value = "";
  document.getElementById("startDate").value = "";
  document.getElementById("endDate").value = "";

  previewTitle.textContent = "Judul Banner";
  previewDesc.textContent = "Deskripsi banner akan tampil di sini.";
  previewImage.style.backgroundImage = "url('https://via.placeholder.com/600x200')";
}


//EDIT BANNER

let currentEditingRow = null;

document.querySelectorAll('tbody[data-content="active"] a[href="#"]').forEach(editBtn => {
  editBtn.addEventListener("click", (e) => {
    e.preventDefault();

    currentEditingRow = e.target.closest("tr");

    // ambil data lama
    const oldTitle = currentEditingRow.children[1].textContent;
    const oldSchedule = currentEditingRow.children[2].textContent;
    const [oldStart, oldEnd] = oldSchedule.split(" - ");

    // isi modal
    document.getElementById("editTitle").value = oldTitle;
    document.getElementById("editStart").value = oldStart;
    document.getElementById("editEnd").value = oldEnd;
    document.getElementById("editStatus").value = "active";

    // buka modal
    document.getElementById("editModal").classList.remove("hidden");
  });
});


document.getElementById("editCancel").addEventListener("click", () => {
  document.getElementById("editModal").classList.add("hidden");
});


document.getElementById("editSave").addEventListener("click", () => {
  const title = document.getElementById("editTitle").value.trim();
  const start = document.getElementById("editStart").value;
  const end = document.getElementById("editEnd").value;
  const status = document.getElementById("editStatus").value;

  if (!title || !start || !end) {
    alert("Lengkapi semua field!");
    return;
  }

  const newStatusHTML =
    status === "active"
      ? `<span class="min-w-[84px] rounded-full px-4 py-1 text-sm bg-green-100 text-green-800">Aktif</span>`
      : `<span class="min-w-[84px] rounded-full px-4 py-1 text-sm bg-gray-200 text-gray-800">Arsip</span>`;

  // UPDATE ISI ROW
  currentEditingRow.children[1].textContent = title;
  currentEditingRow.children[2].textContent = `${start} - ${end}`;
  currentEditingRow.children[3].innerHTML = newStatusHTML;

  // PINDAHKAN ROW JIKA STATUS BERUBAH
  const actionCell = currentEditingRow.children[4];

  if (status === "archive") {
    actionCell.innerHTML = `<a href="#" class="hover:text-primary view-btn">View</a>`;
    archiveTbody.appendChild(currentEditingRow);

    actionCell.querySelector(".view-btn").addEventListener("click", (ev) => {
      ev.preventDefault();

      viewTitle.textContent = currentEditingRow.children[1].textContent;
      viewSchedule.textContent = currentEditingRow.children[2].textContent;
      viewStatus.textContent = "Arsip";

      viewModal.classList.remove("hidden");
    });

  } else {
    actionCell.innerHTML = `<a href="#" class="hover:text-primary edit-btn">Edit</a>`;
    activeTbody.appendChild(currentEditingRow);

    actionCell.querySelector(".edit-btn").addEventListener("click", (ev) => {
      ev.preventDefault();

      currentEditingRow = ev.target.closest("tr");

      const oldTitle = currentEditingRow.children[1].textContent;
      const oldSchedule = currentEditingRow.children[2].textContent;
      const [oldStart, oldEnd] = oldSchedule.split(" - ");

      document.getElementById("editTitle").value = oldTitle;
      document.getElementById("editStart").value = oldStart;
      document.getElementById("editEnd").value = oldEnd;
      document.getElementById("editStatus").value = "active";

      document.getElementById("editModal").classList.remove("hidden");
    });
  }

  // TUTUP MODAL
  document.getElementById("editModal").classList.add("hidden");
});



//   VIEW BANNER (TAB ARSIP)

const viewModal = document.getElementById("viewModal");
const viewTitle = document.getElementById("viewTitle");
const viewSchedule = document.getElementById("viewSchedule");
const viewStatus = document.getElementById("viewStatus");
const viewClose = document.getElementById("viewClose");

// ambil semua tombol "View" di tab Arsip
document.querySelectorAll('tbody[data-content="archive"] a[href="#"]').forEach(viewBtn => {
  viewBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const row = e.target.closest("tr");

    // isi data ke modal
    viewTitle.textContent = row.children[1].textContent;
    viewSchedule.textContent = row.children[2].textContent;
    viewStatus.textContent = "Arsip";

    // buka modal
    viewModal.classList.remove("hidden");
  });
});

// Tutup modal
viewClose.addEventListener("click", () => {
  viewModal.classList.add("hidden");
});

