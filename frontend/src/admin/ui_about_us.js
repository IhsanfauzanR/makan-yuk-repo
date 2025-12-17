// ===============================
// UI ABOUT US
// ===============================

// Contoh: highlight menu aktif otomatis
document.querySelectorAll("nav a").forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("text-primary", "font-semibold");
  }
});

// Placeholder jika nanti mau dikembangkan
console.log("About Us page loaded");
