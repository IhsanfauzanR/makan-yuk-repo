// src/api/menu.js
const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/admin`;

function getToken() {
  return localStorage.getItem("adminToken");
}

export async function fetchMenu() {
  const res = await fetch(`${BASE_URL}/menu`, {
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });

  const json = await res.json();
  return json.data;
}

export async function createMenu(formData) {
  const res = await fetch(`${BASE_URL}/menu`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getToken()}`
    },
    body: formData
  });

  return (await res.json()).data;
}

export async function updateMenu(id, formData) {
  const res = await fetch(`${BASE_URL}/menu/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${getToken()}`
    },
    body: formData
  });

  return (await res.json()).data;
}

export async function deleteMenu(id) {
  await fetch(`${BASE_URL}/menu/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`
    }
  });
}
