import { useCart } from './useCart';

export default function CartPage() {
  const { cartItems, subtotal, gst, total, remove, update, clear } = useCart();

  if (cartItems.length === 0) {
    return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Your cart is empty.</p>;
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      <button onClick={clear} className="btn-clear">Clear cart</button>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id}>
              <td className="cart-item-name">
                <img src={item.image} alt={item.title} width={40} />
                <span>{item.title}</span>
              </td>
              <td>${item.price.toFixed(2)}</td>
              <td>
                <input type="number" min={1} max={item.stock} value={item.quantity} onChange={(e) => update(item.id, Number(e.target.value))} style={{ width: '3.5rem' }} />
              </td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button onClick={() => remove(item.id)} className="btn-remove">
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Price summary */}
      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal</span>
          <span>${(subtotal || 0).toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>GST (10%)</span>
          <span>${(gst || 0).toFixed(2)}</span>
        </div>
        <div className="summary-row summary-total">
          <strong>Total</strong>
          <strong>${(total || 0).toFixed(2)}</strong>
        </div>
      </div>
    </div>
  );
}