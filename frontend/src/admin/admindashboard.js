
    const profileGroup = document.querySelector(".group");
    const dropdown = profileGroup.querySelector(".group-hover\\:block");

    let hoverTimer;

    profileGroup.addEventListener("mouseenter", () => {
        hoverTimer = setTimeout(() => {
            dropdown.style.display = "block";
        }, 300); // delay 250ms (bisa atur 300ms kalau mau lebih lambat)
    });

    profileGroup.addEventListener("mouseleave", () => {
        clearTimeout(hoverTimer);
        dropdown.style.display = "none";
    });


    const inputTitle = document.getElementById('inputTitle');
    const inputDesc = document.getElementById('inputDesc');
    const bannerFile = document.getElementById('bannerFile');
    const previewTitle = document.getElementById('previewTitle');
    const previewDesc = document.getElementById('previewDesc');
    const previewImage = document.getElementById('previewImage');

    inputTitle.addEventListener('input', () => previewTitle.textContent = inputTitle.value || 'Judul Banner');
    inputDesc.addEventListener('input', () => previewDesc.textContent = inputDesc.value || 'Deskripsi banner akan tampil di sini.');

    bannerFile.addEventListener('change', () => {
      const file = bannerFile.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      previewImage.style.backgroundImage = `url('${url}')`;
    });

document.getElementById("btnTambahMenu").addEventListener("click", function () {
            window.location.href = "/public/admin/popups/popupform.html";
        });