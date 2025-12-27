const STORAGE_KEY = "vouchers";

/* =======================
   GET ALL VOUCHER
======================= */
export function fetchVoucher() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

/* =======================
   CREATE VOUCHER
======================= */
export function createVoucher(voucher) {
  const vouchers = fetchVoucher();

  vouchers.push({
    id: Date.now(), // id unik
    kode: voucher.kode,
    deskripsi: voucher.deskripsi,
    tanggal_mulai: voucher.tanggal_mulai,
    tanggal_selesai: voucher.tanggal_selesai,
    created_at: new Date().toISOString()
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(vouchers));
}

/* =======================
   UPDATE VOUCHER
======================= */
export function updateVoucher(id, updatedData) {
  const vouchers = fetchVoucher();
  const index = vouchers.findIndex(v => v.id === id);

  if (index !== -1) {
    vouchers[index] = {
      ...vouchers[index],
      ...updatedData,
      updated_at: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vouchers));
  }
}

/* =======================
   DELETE VOUCHER
======================= */
export function deleteVoucher(id) {
  const vouchers = fetchVoucher().filter(v => v.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vouchers));
}
