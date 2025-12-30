import { fetchVouchers } from "../api/user/voucher.js";

// ===============================
// ELEMENT
// ===============================
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

// ===============================
// TAB SWITCH
// ===============================
tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;

    tabButtons.forEach(b => {
      b.classList.remove(
        "border-primary",
        "text-primary",
        "font-bold"
      );
      b.classList.add(
        "border-transparent",
        "text-subtext-light",
        "dark:text-gray-400"
      );
    });

    btn.classList.remove("border-transparent", "text-subtext-light", "dark:text-gray-400");
    btn.classList.add("border-primary", "text-primary", "font-bold");

    tabContents.forEach(c => c.classList.add("hidden"));
    document
      .querySelector(`.tab-content[data-content="${target}"]`)
      ?.classList.remove("hidden");
  });
});


// ===============================
// FORMAT DATE
// ===============================
function formatDateRange(start, end) {
  const opt = { day: "2-digit", month: "short", year: "numeric" };
  return `${new Date(start).toLocaleDateString("id-ID", opt)} – ${new Date(
    end
  ).toLocaleDateString("id-ID", opt)}`;
}

// ===============================
// RENDER VOUCHER
// ===============================
function renderVoucher(v) {
  const container = document.querySelector(
    `.tab-content[data-content="${v.status}"] .grid`
  );

  if (!container) return;

  const image = v.image
    ? `${import.meta.env.VITE_API_BASE_URL}${v.image}`
    : "https://via.placeholder.com/400x300?text=Voucher";

  const statusColor = {
    active: "text-green-500",
    upcoming: "text-orange-400",
    expired: "text-gray-400",
  };

  const card = `
    <div class="voucher-item flex flex-col xl:flex-row bg-white dark:bg-background-dark/50 rounded-xl shadow overflow-hidden animate-fade">
      <div class="w-full xl:w-1/3 bg-cover bg-center aspect-video xl:aspect-square"
        style="background-image:url('${image}')">
      </div>

      <div class="p-4 flex flex-col justify-center">
        <p class="${statusColor[v.status]} font-medium capitalize">${v.status}</p>
        <h3 class="voucher-title text-lg font-bold">${v.deskripsi}</h3>
        <p class="voucher-desc text-primary text-lg font-bold">${v.diskon}% Off</p>
        <p class="text-subtext-light dark:text-gray-400">
          Valid ${formatDateRange(v.tanggal_mulai, v.tanggal_selesai)}
        </p>
      </div>
    </div>
  `;

  container.insertAdjacentHTML("beforeend", card);
}

// ===============================
// LOAD VOUCHER (USER)
// ===============================
async function loadVoucherUser() {
  try {
    const data = await fetchVouchers();

    // clear all grid
    tabContents.forEach(c => {
      const grid = c.querySelector(".grid");
      if (grid) grid.innerHTML = "";
    });

    if (!data || !data.length) return;

    // render based on status
    data.forEach(renderVoucher);

    // ===============================
    // DEFAULT TAB = ACTIVE
    // ===============================
    tabContents.forEach(c => c.classList.add("hidden"));
    document
      .querySelector('.tab-content[data-content="active"]')
      ?.classList.remove("hidden");

  } catch (err) {
    console.error("Gagal load voucher user:", err);
  }
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadVoucherUser);
