// api.js: ALL calls to the backend live here, so components stay clean.
const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// TODO: rename "items" to your topic. Same 4 functions, new path.
export const getItems = () => request("/api/items");
export const createItem = (item) =>
  request("/api/items", { method: "POST", body: JSON.stringify(item) });
export const updateItem = (id, changes) =>
  request("/api/items/" + id, { method: "PATCH", body: JSON.stringify(changes) });
export const deleteItem = (id) => request("/api/items/" + id, { method: "DELETE" });
