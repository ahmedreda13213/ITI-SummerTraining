import { useState } from 'react';

const initialProducts = [
  { id: 1, name: 'Burger', count: 0 },
  { id: 2, name: 'Fries', count: 0 },
  { id: 3, name: 'Ice Cream', count: 0 }
];

export default function Cart() {
  const [items, setItems] = useState(initialProducts);

  const increase = (id) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, count: item.count + 1 } : item
    ));
  };

  const decrease = (id) => {
    setItems(items.map(item =>
      item.id === id && item.count > 1
        ? { ...item, count: item.count - 1 }
        : item
    ));
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const resetAll = () => {
    setItems(initialProducts);
  };

  return (
    <div>
      <h2>🛒 Cart</h2>
      {items.length === 0 ? (
        <p className="text-danger fw-bold">No Product</p>
      ) : (
        <>
          <ul className="list-group mb-4">
            {items.map(item => (
              <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                <span>{item.name} ({item.count})</span>
                <div>
                  <button className="btn btn-success btn-sm me-2" onClick={() => increase(item.id)}>
                    <i className="fas fa-plus"></i>
                  </button>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => decrease(item.id)} disabled={item.count === 1}>
                    <i className="fas fa-minus"></i>
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteItem(item.id)}>
                    <i className="fas fa-trash"></i> Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <button className="btn btn-outline-danger" onClick={resetAll}>
            <i className="fas fa-sync-alt me-2"></i>Reset All
          </button>
        </>
      )}
    </div>
  );
}
