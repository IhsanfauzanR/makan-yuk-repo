

    // === QR CODE GENERATION (PNG & SVG) ===
    (function () {
      const input = document.getElementById('qrInputUrl');
      const btn = document.getElementById('generateQrBtn');
      const sizeInput = document.getElementById('qrSize');
      const canvasWrap = document.getElementById('qrCanvasWrap');
      const placeholder = document.getElementById('qrPlaceholder');
      const qrInfo = document.getElementById('qrInfo');
      const downloadPng = document.getElementById('downloadPng');
      const downloadSvg = document.getElementById('downloadSvg');

      // helper to clear result area
      function clearResult() {
        canvasWrap.innerHTML = '';
        canvasWrap.appendChild(placeholder);
        qrInfo.textContent = 'Your QR code will appear here';
        downloadPng.href = '#';
        downloadSvg.href = '#';
        downloadPng.classList.add('opacity-50');
        downloadSvg.classList.add('opacity-50');
        downloadPng.removeAttribute('download');
        downloadSvg.removeAttribute('download');
      }

      // ensure placeholder exists reference (if removed)
      if (!placeholder) {
        const ph = document.createElement('span');
        ph.id = 'qrPlaceholder';
        ph.className = 'material-symbols-outlined text-6xl text-gray-400 dark:text-gray-500';
        ph.textContent = 'qr_code_2';
      }

      clearResult();

      btn.addEventListener('click', async () => {
        const url = input.value.trim();
        const size = parseInt(sizeInput.value) || 400;

        if (!url) {
          alert('Masukkan URL terlebih dahulu.');
          return;
        }

        // show loading
        qrInfo.textContent = 'Generating...';
        canvasWrap.innerHTML = '<div class="w-48 h-48 flex items-center justify-center">Generating...</div>';

        try {
          // PNG dataURL via canvas
          const dataUrl = await QRCode.toDataURL(url, { width: size, margin: 1 });
          // set PNG preview (img)
          canvasWrap.innerHTML = `<img id="qrImgPreview" src="${dataUrl}" alt="QR" class="w-48 h-48" />`;
          qrInfo.textContent = 'Right-click or use the buttons to download.';

          // set download link for PNG
          downloadPng.href = dataUrl;
          downloadPng.setAttribute('download', 'qrcode.png');
          downloadPng.classList.remove('opacity-50');

          // SVG string
          const svgString = await QRCode.toString(url, { type: 'svg', margin: 1, width: size });
          // create data URI for svg
          const svgDataUri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
          downloadSvg.href = svgDataUri;
          downloadSvg.setAttribute('download', 'qrcode.svg');
          downloadSvg.classList.remove('opacity-50');
        } catch (err) {
          console.error(err);
          alert('Gagal membuat QR: ' + (err && err.message ? err.message : err));
          clearResult();
        }
      });
    })();

    // === Ad Popup Edit & Delete handlers ===
    (function () {
      const popupList = document.getElementById('popupList');
      const editModal = document.getElementById('editPopupModal');
      const modalTitle = document.getElementById('modalTitle');
      const modalDesc = document.getElementById('modalDesc');
      const modalCancel = document.getElementById('modalCancel');
      const modalSave = document.getElementById('modalSave');

      let currentEditingItem = null;

      // delegate edit/delete clicks
      popupList.addEventListener('click', (e) => {
        const editBtn = e.target.closest('.btn-edit');
        const delBtn = e.target.closest('.btn-delete');

        if (editBtn) {
          const item = editBtn.closest('.popup-item');
          openEditModal(item);
          return;
        }

        if (delBtn) {
          const item = delBtn.closest('.popup-item');
          handleDelete(item);
          return;
        }
      });

      function openEditModal(item) {
        currentEditingItem = item;
        modalTitle.value = item.dataset.title || '';
        modalDesc.value = item.dataset.desc || '';
        editModal.classList.remove('hidden');
        // trap focus simple: focus first input
        modalTitle.focus();
      }

      modalCancel.addEventListener('click', () => {
        closeModal();
      });

      // Save in modal (dummy: update DOM attributes + text)
      modalSave.addEventListener('click', () => {
        if (!currentEditingItem) return closeModal();
        const newTitle = modalTitle.value.trim();
        const newDesc = modalDesc.value.trim();
        if (!newTitle) { alert('Title tidak boleh kosong'); return; }

        // update dataset
        currentEditingItem.dataset.title = newTitle;
        currentEditingItem.dataset.desc = newDesc;

        // update visible texts inside card
        const titleEl = currentEditingItem.querySelector('.flex-grow p.font-semibold');
        const descEl = currentEditingItem.querySelector('.flex-grow p.text-sm');
        if (titleEl) titleEl.textContent = newTitle;
        if (descEl) descEl.textContent = newDesc;

        // TODO: call API to persist changes

        closeModal();
      });

      function closeModal() {
        editModal.classList.add('hidden');
        currentEditingItem = null;
      }

      function handleDelete(item) {
        const title = item.dataset.title || 'this item';
        if (!confirm(`Hapus "${title}"? Aksi ini tidak dapat dibatalkan.`)) return;
        // remove from DOM
        item.remove();
        // TODO: call API to delete from server
      }

      // close modal when clicking on backdrop
      editModal.addEventListener('click', (e) => {
        if (e.target === editModal) closeModal();
      });

      // Toggle active label text when checkbox toggled
      popupList.addEventListener('change', (e) => {
        if (e.target.classList.contains('toggle-active')) {
          const wrapper = e.target.closest('.popup-item');
          const label = wrapper?.querySelector('span.ml-3');
          if (label) {
            if (e.target.checked) {
              label.textContent = 'Active';
              label.classList.remove('text-gray-500');
            } else {
              label.textContent = 'Inactive';
              label.classList.add('text-gray-500');
            }
          }
          // TODO: call API to update active state
        }
      });
    })();

    // Tambah pop up (navigasi ke form) - sesuai program2 behavior
    (function () {
      const tambahBtn = document.getElementById('tambahPopUpIklan');
      if (tambahBtn) {
        tambahBtn.addEventListener('click', function () {
          window.location.href = "/admin/popups/popupformpopup.html";
        });
      }
    })();


document.getElementById('tambahPopUpIklan').addEventListener('click', function () {
          window.location.href = "/admin/popups/popupformpopup.html";
        });