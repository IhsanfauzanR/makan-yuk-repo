// DROPDOWN PROFIL
const avatar = document.getElementById("adminAvatar");
const dropdown = document.getElementById("profileDropdown");

let dropdownTimer;

avatar.addEventListener("mouseenter", () => {
    dropdownTimer = setTimeout(() => dropdown.classList.remove("hidden"), 200);
});
avatar.addEventListener("mouseleave", () => clearTimeout(dropdownTimer));
dropdown.addEventListener("mouseenter", () => clearTimeout(dropdownTimer));
dropdown.addEventListener("mouseleave", () => dropdown.classList.add("hidden"));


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


// BUKA MODAL TAMBAH
btnTambahMenu.addEventListener("click", () => {
    modalTambahMenu.classList.remove("hidden");
});

// TUTUP MODAL TAMBAH
closeTambahMenu.addEventListener("click", () => {
    modalTambahMenu.classList.add("hidden");
});


// KONVERSI FILE KE BASE64
function toBase64(file, callback) {
    const reader = new FileReader();
    reader.onload = () => callback(reader.result);
    reader.readAsDataURL(file);
}


// SIMPAN MENU BARU
saveTambahMenu.addEventListener("click", () => {
    const nama = document.getElementById("menuNama").value.trim();
    const deskripsi = document.getElementById("menuDeskripsi").value.trim();
    const harga = document.getElementById("menuHarga").value.trim();
    const file = document.getElementById("menuGambarFile").files[0];

    if (!nama || !deskripsi || !harga || !file) {
        alert("Semua field harus diisi!");
        return;
    }

    toBase64(file, (gambarBase64) => {
        const newCard = document.createElement("div");
        newCard.className =
            "relative flex flex-col gap-3 pb-3 bg-white/50 dark:bg-black/20 rounded-xl overflow-hidden group menu-card";

        newCard.innerHTML = `
            <div class="absolute top-3 right-3 bg-primary/80 text-white text-xs font-bold px-2 py-1 rounded-full cursor-pointer edit-trigger">Edit</div>

            <div class="w-full bg-center bg-no-repeat aspect-video bg-cover" style='background-image: url("${gambarBase64}")'></div>

            <div class="p-4 pt-0">
                <p class="text-text-light dark:text-text-dark text-lg font-medium leading-normal">${nama}</p>
                <p class="text-subtext-light dark:text-subtext-dark text-sm">${deskripsi}</p>
                <p class="text-text-light dark:text-text-dark text-base font-bold mt-2">Rp${harga}</p>
            </div>
        `;

        grid.appendChild(newCard);

        saveMenuToLocalStorage();
        modalTambahMenu.classList.add("hidden");

        document.getElementById("menuNama").value = "";
        document.getElementById("menuDeskripsi").value = "";
        document.getElementById("menuHarga").value = "";
        document.getElementById("menuGambarFile").value = "";
    });
});


// BUKA MODAL EDIT
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("edit-trigger")) {
        currentCard = e.target.closest(".menu-card");

        const nama = currentCard.querySelector("p.text-lg").textContent;
        const deskripsi = currentCard.querySelector("p.text-sm").textContent;
        const harga = currentCard.querySelector("p.font-bold").textContent.replace("Rp", "");
        const bg = currentCard.querySelector("[style]").style.backgroundImage;
        const gambar = bg.slice(5, -2); // ambil base64

        document.getElementById("editNama").value = nama;
        document.getElementById("editDeskripsi").value = deskripsi;
        document.getElementById("editHarga").value = harga;
        document.getElementById("editGambarFile").value = "";
        document.getElementById("editGambarFile").setAttribute("data-old", gambar);

        modalEditMenu.classList.remove("hidden");
    }
});


// SIMPAN EDIT MENU
saveEditMenu.addEventListener("click", () => {
    if (!currentCard) return;

    const nama = document.getElementById("editNama").value.trim();
    const deskripsi = document.getElementById("editDeskripsi").value.trim();
    const harga = document.getElementById("editHarga").value.trim();

    const file = document.getElementById("editGambarFile").files[0];
    const gambarLama = document.getElementById("editGambarFile").getAttribute("data-old");

    function updateCard(gambarFinal) {
        currentCard.querySelector("p.text-lg").textContent = nama;
        currentCard.querySelector("p.text-sm").textContent = deskripsi;
        currentCard.querySelector("p.font-bold").textContent = "Rp" + harga;
        currentCard.querySelector("[style]").style.backgroundImage = `url("${gambarFinal}")`;

        modalEditMenu.classList.add("hidden");
        saveMenuToLocalStorage();
    }

    if (file) {
        toBase64(file, (newImg) => updateCard(newImg));
    } else {
        updateCard(gambarLama);
    }
});

closeEditMenu.addEventListener("click", () => {
    modalEditMenu.classList.add("hidden");
});


// SIMPAN KE LOCAL STORAGE
function saveMenuToLocalStorage() {
    const cards = document.querySelectorAll(".menu-card");

    const menuList = [];

    cards.forEach(card => {
        const nama = card.querySelector("p.text-lg").textContent;
        const deskripsi = card.querySelector("p.text-sm").textContent;
        const harga = card.querySelector("p.font-bold").textContent.replace("Rp", "");
        const bg = card.querySelector("[style]").style.backgroundImage;
        const gambar = bg.slice(5, -2);

        menuList.push({ nama, deskripsi, harga, gambar });
    });

    localStorage.setItem("daftarMenu", JSON.stringify(menuList));
}


// LOAD DARI LOCAL STORAGE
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
            <div class="absolute top-3 right-3 bg-primary/80 text-white text-xs font-bold px-2 py-1 rounded-full cursor-pointer edit-trigger">Edit</div>

            <div class="w-full bg-center bg-no-repeat aspect-video bg-cover"
                style='background-image: url("${item.gambar}")'></div>

            <div class="p-4 pt-0">
                <p class="text-text-light dark:text-text-dark text-lg font-medium">${item.nama}</p>
                <p class="text-subtext-light dark:text-subtext-dark text-sm">${item.deskripsi}</p>
                <p class="text-text-light dark:text-text-dark font-bold mt-2">Rp${item.harga}</p>
            </div>
        `;

        grid.appendChild(card);
    });
});
