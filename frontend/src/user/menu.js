// === Tabs ===
    const tabs = document.querySelectorAll(".tab-button");
    const contents = document.querySelectorAll(".tab-content");

    function activateTab(tabName) {
      tabs.forEach(btn => {
        const isActive = btn.dataset.tab === tabName;
        btn.classList.toggle("text-primary", isActive);
        btn.classList.toggle("font-bold", isActive);
        btn.classList.toggle("border-primary", isActive);
        btn.classList.toggle("text-[#897561]", !isActive);
        btn.classList.toggle("dark:text-gray-400", !isActive);
        btn.classList.toggle("border-transparent", !isActive);
      });

      contents.forEach(content => {
        content.classList.toggle("active", content.dataset.content === tabName);
      });
    }


    activateTab("active");

    tabs.forEach(btn => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tab));
    });

    // === Search Function ===
    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("keyup", () => {
      const filter = searchInput.value.toLowerCase();
      const activeTab = document.querySelector(".tab-content.active");
      const menuItems = activeTab.querySelectorAll(".menu-item");

      menuItems.forEach(item => {
        const title = item.querySelector(".menu-title").textContent.toLowerCase();
        const desc = item.querySelector(".menu-desc").textContent.toLowerCase();
        if (title.includes(filter) || desc.includes(filter)) {
          item.style.display = "";
        } else {
          item.style.display = "none";
        }
      });
    });

