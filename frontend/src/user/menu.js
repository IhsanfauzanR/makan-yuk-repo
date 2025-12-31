import { fetchKategori, fetchAllMenu } from "../api/user/menuUser.js";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const tabs = document.getElementById("tabs");
const content = document.getElementById("menuContent");

//menu
function createMenuCard(menu) {
  const imageUrl = menu.media?.length
    ? `${BASE_URL}${menu.media[0].url}`
    : "/assets/default-menu.png";

  return `
    <div class="menu-item bg-white dark:bg-black/20 rounded-xl shadow-md overflow-hidden relative">
      ${
        menu.is_terfavorit
          ? `
        <div class="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
          Favorite
        </div>`
          : ""
      }
      <img src="${imageUrl}" class="w-full aspect-[4/3] object-cover">
      <div class="p-4">
        <p class="menu-title text-lg font-semibold">${menu.nama_menu}</p>
        <p class="menu-desc text-sm text-subtext-light dark:text-subtext-dark">
          ${menu.deskripsi ?? "-"}
        </p>
        <p class="font-bold text-base mt-2">
          Rp${Number(menu.harga).toLocaleString("id-ID")}
        </p>
      </div>
    </div>
  `;
}

/* ================= TAB HANDLER ================= */
function showTab(tabId) {
  const id = String(tabId);

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.dataset.active = btn.dataset.id === id;
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    const visible = panel.dataset.id === id;
    panel.classList.toggle("hidden", !visible);
    if (visible) panel.classList.add("animate-fade-in");
  });
}

/* ================= SEARCH ================= */
function initSearch() {
  const searchInput = document.getElementById("searchInput");

  searchInput?.addEventListener("keyup", () => {
    const keyword = searchInput.value.toLowerCase();
    const activePanel = document.querySelector(".tab-panel:not(.hidden)");
    if (!activePanel) return;

    activePanel.querySelectorAll(".menu-item").forEach((item) => {
      const title =
        item.querySelector(".menu-title")?.textContent.toLowerCase() || "";
      const desc =
        item.querySelector(".menu-desc")?.textContent.toLowerCase() || "";

      item.classList.toggle(
        "hidden",
        !(title.includes(keyword) || desc.includes(keyword))
      );
    });
  });
}

/* ================= INIT ================= */
async function initMenu() {
  const [kategori, menu] = await Promise.all([fetchKategori(), fetchAllMenu()]);

  tabs.innerHTML = "";
  content.innerHTML = "";

  kategori.forEach((kat, index) => {
    /* TAB BUTTON */
    const btn = document.createElement("button");
    btn.className =
      "tab-btn pb-3 pt-3 border-b-2 border-transparent text-sm font-bold data-[active=true]:border-primary data-[active=true]:text-primary";
    btn.dataset.id = String(kat.id);
    btn.textContent = kat.nama_kategori;
    btn.onclick = () => showTab(kat.id);
    tabs.appendChild(btn);

    /* TAB PANEL */
    const panel = document.createElement("div");
    panel.className = "tab-panel hidden animate-fade-in";
    panel.dataset.id = String(kat.id);

    const grid = document.createElement("div");
    grid.className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6";

    const menuByKategori = menu.filter(
      (m) => String(m.kategori_id) === String(kat.id)
    );

    if (!menuByKategori.length) {
      grid.innerHTML = "<p class='text-subtext-light'>Belum ada menu</p>";
    } else {
      menuByKategori.forEach((m) => {
        grid.innerHTML += createMenuCard(m);
      });
    }

    panel.appendChild(grid);
    content.appendChild(panel);

    /* DEFAULT TAB */
    if (index === 0) showTab(kat.id);
  });

  initSearch();
}

/* START */
initMenu();
