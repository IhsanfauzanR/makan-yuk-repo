document.addEventListener("DOMContentLoaded", () => {

  // DATA STORAGE
  let data = JSON.parse(localStorage.getItem("kategori")) || {
    hidangan: ["Dessert", "Hidangan Utama"],
    minuman: ["Minuman"]
  };

  let activeTab = "hidangan";

  // ELEMENTS
  const tabHidangan = document.getElementById("kategoriHidanganTab");
  const tabMinuman = document.getElementById("kategoriMinumanTab");
  const judulForm = document.getElementById("judulForm");
  const judulList = document.getElementById("judulList");
  const inputKategori = document.getElementById("inputKategori");
  const btnTambah = document.getElementById("btnTambahKategori");
  const listKategori = document.getElementById("listKategori");

  const avatar = document.getElementById("adminAvatar");
  const dropdown = document.getElementById("profileDropdown");

  // SAVE FUNCTION
  const save = () =>
    localStorage.setItem("kategori", JSON.stringify(data));

  // RENDER LIST
  function renderList() {
    listKategori.innerHTML = "";

    data[activeTab].forEach((item, idx) => {
      const card = document.createElement("div");
      card.className =
        "flex items-center justify-between bg-background-light dark:bg-gray-800 px-4 py-2 rounded-lg min-w-[180px]";

      const name = document.createElement("span");
      name.className = "font-medium";
      name.textContent = item;

      const buttons = document.createElement("div");
      buttons.className = "flex gap-2";

      // EDIT
      const btnEdit = document.createElement("button");
      btnEdit.className = "p-1 bg-gray-200 dark:bg-gray-700 rounded";
      btnEdit.innerHTML = `<span class='material-symbols-outlined text-sm'>edit</span>`;
      btnEdit.onclick = () => {
        const newName = prompt("Edit kategori:", item);
        if (newName?.trim()) {
          data[activeTab][idx] = newName.trim();
          save();
          renderList();
        }
      };

      // DELETE
      const btnDel = document.createElement("button");
      btnDel.className = "p-1 bg-red-600 text-white rounded";
      btnDel.innerHTML = `<span class='material-symbols-outlined text-sm'>delete</span>`;
      btnDel.onclick = () => {
        if (confirm("Hapus kategori ini?")) {
          data[activeTab].splice(idx, 1);
          save();
          renderList();
        }
      };

      buttons.append(btnEdit, btnDel);
      card.append(name, buttons);
      listKategori.append(card);
    });
  }

  // SWITCH TAB
  function switchTab(tab) {
    activeTab = tab;

    if (tab === "hidangan") {
      tabHidangan.classList.add("bg-primary", "text-white");
      tabMinuman.classList.remove("bg-primary", "text-white");
      tabMinuman.classList.add("bg-gray-200");

      judulForm.textContent = "Tambah Kategori Hidangan Baru";
      judulList.textContent = "Kategori Hidangan Saat Ini";
    } else {
      tabMinuman.classList.add("bg-primary", "text-white");
      tabHidangan.classList.remove("bg-primary", "text-white");
      tabHidangan.classList.add("bg-gray-200");

      judulForm.textContent = "Tambah Kategori Minuman Baru";
      judulList.textContent = "Kategori Minuman Saat Ini";
    }

    renderList();
  }

  // ADD CATEGORY
  btnTambah.addEventListener("click", () => {
    const nama = inputKategori.value.trim();
    if (!nama) return alert("Nama kategori tidak boleh kosong!");

    data[activeTab].push(nama);
    save();
    inputKategori.value = "";
    renderList();
  });

  // TAB EVENTS
  tabHidangan.addEventListener("click", () => switchTab("hidangan"));
  tabMinuman.addEventListener("click", () => switchTab("minuman"));

  // PROFILE DROPDOWN
  avatar.addEventListener("click", () => {
    dropdown.classList.toggle("hidden");
  });

  document.addEventListener("click", (e) => {
    if (!avatar.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.add("hidden");
    }
  });

  // INIT
  switchTab("hidangan");
});
