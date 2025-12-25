const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const BASE_URL = `${API_BASE_URL}`;

// Ambil token dan adminId dari localStorage
export function getToken() {
  return localStorage.getItem("adminToken");
}

export function getAdminId() {
  return localStorage.getItem("adminId");
}

// GET Admin Profile
export async function fetchAdminProfile() {
  const id = getAdminId();
  const token = getToken();

  const res = await fetch(`${BASE_URL}/admin/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data.data;
}

// UPDATE Admin Profile
export async function updateAdminProfile(payload) {
  const id = getAdminId();
  const token = getToken();

  const res = await fetch(`${BASE_URL}/admin/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data.data;
}


// DELETE ADMIN
export async function deleteAdmin() {
  const id = getAdminId();
  const token = getToken();

  const res = await fetch(`${BASE_URL}/admin/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}
