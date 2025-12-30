const BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/admin/popupiklan`;

export async function createPopupIklan(formData) {
    const res = await fetch(`${BASE_URL}`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${getToken()}`
        },
        body: formData
    });

    return (await res.json()).data;
}