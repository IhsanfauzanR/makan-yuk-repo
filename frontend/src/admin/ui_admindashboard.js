// DROPDOWN PROFIL

const avatar = document.getElementById("adminAvatar");
const dropdown = document.getElementById("profileDropdown");

let dropdownTimer;

avatar.addEventListener("mouseenter", () => {
    dropdownTimer = setTimeout(() => {
        dropdown.classList.remove("hidden");
    }, 200);
});

avatar.addEventListener("mouseleave", () => {
    clearTimeout(dropdownTimer);
});

dropdown.addEventListener("mouseenter", () => {
    clearTimeout(dropdownTimer);
});

dropdown.addEventListener("mouseleave", () => {
    dropdown.classList.add("hidden");
});

// ELEMENT UTAMA
const btnTambahMenu = document.getElementById("btnTambahMenu");
const modalTambahMenu = document.getElementById("modalTambahMenu");
const closeTambahMenu = document.getElementById("closeTambahMenu");
const saveTambahMenu = document.getElementById("saveTambahMenu");

const modalEditMenu = document.getElementById("modalEditMenu");
const closeEditMenu = document.getElementById("closeEditMenu");
const saveEditMenu = document.getElementById("saveEditMenu");

let currentCard = null;

const grid = document.getElementById("menuGrid");


// BUKA MODAL TAMBAH MENU
btnTambahMenu.addEventListener("click", () => {
    modalTambahMenu.classList.remove("hidden");
});

// TUTUP MODAL TAMBAH
closeTambahMenu.addEventListener("click", () => {
    modalTambahMenu.classList.add("hidden");
});


// SIMPAN MENU BARU
saveTambahMenu.addEventListener("click", () => {
    const nama = document.getElementById("menuNama").value.trim();
    const deskripsi = document.getElementById("menuDeskripsi").value.trim();
    const harga = document.getElementById("menuHarga").value.trim();
    const gambar = document.getElementById("menuGambar").value.trim();

    if (!nama || !deskripsi || !harga || !gambar) {
        alert("Semua field harus diisi!");
        return;
    }

    const newCard = document.createElement("div");
    newCard.className =
        "relative flex flex-col gap-3 pb-3 bg-white/50 dark:bg-black/20 rounded-xl overflow-hidden group menu-card";

    newCard.innerHTML = `
        <div class="absolute top-3 right-3 bg-primary/80 text-white text-xs font-bold px-2 py-1 rounded-full cursor-pointer edit-trigger">
            Edit
        </div>

        <div class="w-full bg-center bg-no-repeat aspect-video bg-cover"
            style='background-image: url("${gambar}");'>
        </div>

        <div class="p-4 pt-0">
            <p class="text-text-light dark:text-text-dark text-lg font-medium leading-normal">${nama}</p>
            <p class="text-subtext-light dark:text-subtext-dark text-sm font-normal leading-normal">${deskripsi}</p>
            <p class="text-text-light dark:text-text-dark text-base font-bold leading-normal mt-2">Rp${harga}</p>
        </div>
    `;

    grid.appendChild(newCard);

    saveMenuToLocalStorage();

    modalTambahMenu.classList.add("hidden");

    document.getElementById("menuNama").value = "";
    document.getElementById("menuDeskripsi").value = "";
    document.getElementById("menuHarga").value = "";
    document.getElementById("menuGambar").value = "";
});


// BUKA MODAL EDIT MENU
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("edit-trigger")) {
        currentCard = e.target.closest(".menu-card");

        const nama = currentCard.querySelector("p.text-lg").textContent;
        const deskripsi = currentCard.querySelector("p.text-subtext-light, p.text-subtext-dark").textContent;
        const harga = currentCard.querySelector("p.font-bold").textContent.replace("Rp", "");
        const bg = currentCard.querySelector("[style]").style.backgroundImage;
        const gambar = bg.slice(5, -2); 

        document.getElementById("editNama").value = nama;
        document.getElementById("editDeskripsi").value = deskripsi;
        document.getElementById("editHarga").value = harga;
        document.getElementById("editGambar").value = gambar;

        modalEditMenu.classList.remove("hidden");
    }
});


// SIMPAN EDIT MENU
saveEditMenu.addEventListener("click", () => {
    if (!currentCard) return;

    currentCard.querySelector("p.text-lg").textContent =
        document.getElementById("editNama").value;

    currentCard.querySelector("p.text-subtext-light, p.text-subtext-dark").textContent =
        document.getElementById("editDeskripsi").value;

    currentCard.querySelector("p.font-bold").textContent =
        "Rp" + document.getElementById("editHarga").value;

    currentCard.querySelector("[style]").style.backgroundImage =
        `url("${document.getElementById("editGambar").value}")`;

    modalEditMenu.classList.add("hidden");

    saveMenuToLocalStorage();
});


closeEditMenu.addEventListener("click", () => {
    modalEditMenu.classList.add("hidden");
});


function saveMenuToLocalStorage() {
    const cards = document.querySelectorAll(".menu-card");

    const menuList = [];

    cards.forEach(card => {
        const nama = card.querySelector("p.text-lg").textContent;
        const deskripsi = card.querySelector("p.text-subtext-light, p.text-subtext-dark").textContent;
        const harga = card.querySelector("p.font-bold").textContent.replace("Rp", "");
        const bg = card.querySelector("[style]").style.backgroundImage;
        const gambar = bg.slice(5, -2);

        menuList.push({ nama, deskripsi, harga, gambar });
    });

    localStorage.setItem("daftarMenu", JSON.stringify(menuList));
}


window.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("daftarMenu");
    if (!saved) return;

    const list = JSON.parse(saved);
    grid.innerHTML = "";

    list.forEach(item => {
        const card = document.createElement("div");
        card.className =
            "relative flex flex-col gap-3 pb-3 bg-white/50 dark:bg-black/20 rounded-xl overflow-hidden group menu-card";

        card.innerHTML = `
            <div class="absolute top-3 right-3 bg-primary/80 text-white text-xs font-bold px-2 py-1 rounded-full cursor-pointer edit-trigger">
                Edit
            </div>

            <div class="w-full bg-center bg-no-repeat aspect-video bg-cover"
                style='background-image: url("${item.gambar}");'>
            </div>

            <div class="p-4 pt-0">
                <p class="text-text-light dark:text-text-dark text-lg font-medium leading-normal">${item.nama}</p>
                <p class="text-subtext-light dark:text-subtext-dark text-sm font-normal leading-normal">${item.deskripsi}</p>
                <p class="text-text-light dark:text-text-dark text-base font-bold leading-normal mt-2">Rp${item.harga}</p>
            </div>
        `;

        grid.appendChild(card);
    });
});
