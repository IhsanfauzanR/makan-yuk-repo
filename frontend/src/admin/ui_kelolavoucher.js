// ================= TAB HANDLER =================

document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  function activateTab(name) {
    contents.forEach(c => {
      c.classList.toggle("hidden", c.dataset.content !== name);
    });

    tabs.forEach(t => {
      if (t.dataset.tab === name) {
        t.classList.add("text-primary", "border-primary");
        t.classList.remove("text-text-light");
      } else {
        t.classList.remove("text-primary", "border-primary");
        t.classList.add("text-text-light");
      }
    });
  }

  activateTab("active");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
  });
});

// ================= MODAL HANDLER =================

const modalEdit = document.getElementById("modal-edit");
const modalDetails = document.getElementById("modal-details");

document.getElementById("btn-edit")?.addEventListener("click", () => {
  modalEdit.classList.remove("hidden");
});

document.getElementById("close-edit")?.addEventListener("click", () => {
  modalEdit.classList.add("hidden");
});

document.getElementById("btn-upcoming-details")?.addEventListener("click", () => {
  modalDetails.classList.remove("hidden");
});

document.getElementById("btn-expired-details")?.addEventListener("click", () => {
  modalDetails.classList.remove("hidden");
});

document.getElementById("close-details")?.addEventListener("click", () => {
  modalDetails.classList.add("hidden");
});

// ================= SAVE EDIT =================

document.getElementById("save-edit")?.addEventListener("click", () => {

  const updated = {
    name: document.getElementById("edit-name").value,
    discount: document.getElementById("edit-discount").value,
    start: document.getElementById("edit-start").value,
    end: document.getElementById("edit-end").value
  };

  document.getElementById("active-voucher-name").textContent = updated.name;
  document.getElementById("active-voucher-discount").textContent = updated.discount;
  document.getElementById("active-voucher-date").textContent =
    `Valid ${updated.start} to ${updated.end} • Min purchase $50`;

  modalEdit.classList.add("hidden");
});
