// src/api/login.js
const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/admin/login`;

// LOGIN
export async function loginAdmin(payload) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || "Login gagal");

  return json.data;
}
