// ========== TAB HANDLER ==========
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

function showTab(tab) {
    tabBtns.forEach(btn => {
        btn.dataset.active = btn.dataset.tab === tab;
    });

    tabPanels.forEach(panel => {
        const visible = panel.dataset.content === tab;
        panel.classList.toggle("hidden", !visible);
        if (visible) panel.classList.add("animate-fade-in");
    });
}

// Default tab:
showTab("Appetizers");

tabBtns.forEach(btn =>
    btn.addEventListener("click", () => showTab(btn.dataset.tab))
);


// ========== SEARCH ==========
const searchInput = document.getElementById("searchInput");

searchInput?.addEventListener("keyup", () => {
    const keyword = searchInput.value.toLowerCase();
    const activePanel = document.querySelector(".tab-panel:not(.hidden)");
    const items = activePanel.querySelectorAll(".menu-item");

    items.forEach(item => {
        const title = item.querySelector(".menu-title").textContent.toLowerCase();
        const desc = item.querySelector(".menu-desc").textContent.toLowerCase();

        item.classList.toggle("hidden", !(title.includes(keyword) || desc.includes(keyword)));
    });
});
