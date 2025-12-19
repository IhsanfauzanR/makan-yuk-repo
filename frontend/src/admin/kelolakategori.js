import { fetchKategori, createKategori } from "../api/kategori.js";

const input = document.getElementById("inputKategori");
const btnTambah = document.getElementById("btnTambahKategori");
const list = document.getElementById("listKategori");

async function renderKategori() {
  const data = await fetchKategori();
  list.innerHTML = "";

  if (!data.length) {
    list.innerHTML = "<p class='text-gray-500'>Belum ada kategori</p>";
    return;
  }

  data.forEach(kat => {
    const div = document.createElement("div");
    div.className = "flex justify-between border p-2 rounded";

    div.innerHTML = `
      <span>${kat.nama_kategori}</span>
    `;

    list.appendChild(div);
  });
}

btnTambah.addEventListener("click", async () => {
  const nama = input.value.trim();
  if (!nama) return alert("Nama kategori wajib diisi");

  await createKategori({ nama_kategori: nama });
  input.value = "";
  renderKategori();
});

renderKategori();
