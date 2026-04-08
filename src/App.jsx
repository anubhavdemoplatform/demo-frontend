import { useState, useEffect } from "react";
import ItemList from "./components/ItemList.jsx";
import AddItemForm from "./components/AddItemForm.jsx";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);

  async function fetchItems() {
    try {
      const resp = await fetch(`${API_BASE}/items`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      setItems(await resp.json());
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function handleAdd(item) {
    const resp = await fetch(`${API_BASE}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    await fetchItems();
  }

  async function handleDelete(id) {
    await fetch(`${API_BASE}/items/${id}`, { method: "DELETE" });
    await fetchItems();
  }

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "system-ui" }}>
      <h1>Demo Frontend</h1>
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      <AddItemForm onAdd={handleAdd} />
      <ItemList items={items} onDelete={handleDelete} />
    </div>
  );
}
