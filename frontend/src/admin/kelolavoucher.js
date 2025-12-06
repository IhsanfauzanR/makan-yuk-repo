document.addEventListener("DOMContentLoaded", () => {

            const tabs = document.querySelectorAll(".tab-btn");
            const contents = document.querySelectorAll(".tab-content");

            function activateTab(tabName) {
              contents.forEach(c => {
                c.style.display = (c.dataset.content === tabName) ? "block" : "none";
              });

              tabs.forEach(t => {
                if (t.dataset.tab === tabName) {
                  t.classList.add("border-b-primary", "text-primary");
                  t.classList.remove("text-[#897561]");
                } else {
                  t.classList.remove("border-b-primary", "text-primary");
                  t.classList.add("text-[#897561]");
                }
              });
            }

            activateTab("active");

            tabs.forEach(tab => {
              tab.addEventListener("click", () => {
                activateTab(tab.dataset.tab);
              });
            });

          });