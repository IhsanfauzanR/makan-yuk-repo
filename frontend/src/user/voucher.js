// Tabs
const tabs = document.querySelectorAll(".tab-button");
const contents = document.querySelectorAll(".tab-content");

function activateTab(tabName) {
  tabs.forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("border-primary", active);
    btn.classList.toggle("text-primary", active);
    btn.classList.toggle("border-transparent", !active);
  });

  contents.forEach((c) => {
    c.classList.toggle("hidden", c.dataset.content !== tabName);
    c.classList.toggle("block", c.dataset.content === tabName);
  });
}

activateTab("active");

tabs.forEach((btn) =>
  btn.addEventListener("click", () => activateTab(btn.dataset.tab))
);

// Search
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {
  const filter = searchInput.value.toLowerCase();
  const vouchers = document.querySelectorAll(".voucher-item");

  vouchers.forEach((voucher) => {
    const title = voucher.querySelector(".voucher-title").textContent.toLowerCase();
    const desc = voucher.querySelector(".voucher-desc").textContent.toLowerCase();
    voucher.style.display = title.includes(filter) || desc.includes(filter) ? "" : "none";
  });
});
