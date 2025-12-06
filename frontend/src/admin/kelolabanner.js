document.addEventListener("DOMContentLoaded", () => {

          const tabs = document.querySelectorAll(".tab-btn");
          const contents = document.querySelectorAll(".tab-content");

          function activateTab(name) {

            contents.forEach(c => {
              c.style.display = (c.dataset.content === name) ? "table-row-group" : "none";
            });

            tabs.forEach(t => {
              if (t.dataset.tab === name) {
                t.classList.remove("border-b-transparent", "text-[#896961]");
                t.classList.add("border-b-primary", "text-primary", "font-bold");
              } else {
                t.classList.remove("border-b-primary", "text-primary", "font-bold");
                t.classList.add("border-b-transparent", "text-[#896961]");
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