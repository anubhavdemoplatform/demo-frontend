export default function ItemList({ items, onDelete }) {
  if (items.length === 0) {
    return <p>No items yet.</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {items.map((item) => (
        <li
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0.5rem 0",
            borderBottom: "1px solid #eee",
          }}
        >
          <span>
            <strong>{item.name}</strong> — ${item.price.toFixed(2)}
            {item.description && (
              <em style={{ color: "#666" }}> ({item.description})</em>
            )}
          </span>
          <button onClick={() => onDelete(item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
