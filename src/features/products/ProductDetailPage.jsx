import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { getStockStatus } from './stockUtils';
import { useCart } from '../cart/useCart';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add, cartItems } = useCart();

  const product = useSelector((state) =>
    state.products.items.find((p) => p.id === Number(id))
  );

  const [qty, setQty] = useState(1);

  if (!product) return <p>Product not found. <button onClick={() => navigate('/')}>Go back</button></p>;

  const { label, cls } = getStockStatus(product.stock);
  const inCart  = cartItems.find((i) => i.id === product.id);
  const cartQty = inCart ? inCart.quantity : 0;
  const maxAdd  = product.stock - cartQty; // remaining quantity user can still add

  function handleAdd() {
    if (qty > 0 && qty <= maxAdd) {
      add(product, qty);
      navigate('/cart');
    }
  }

  return (
    <div className="detail-page">
      <button onClick={() => navigate(-1)} className="btn-back">Back</button>

      <div className="detail-layout">
        <img src={product.image} alt={product.title} className="detail-img" />

        <div className="detail-info">
          <p className="detail-category">{product.category}</p>
          <h2>{product.title}</h2>
          <p className="detail-price">${product.price.toFixed(2)}</p>

          <span className={`stock-badge ${cls}`}>{label}</span>

          <p className="detail-desc">{product.description}</p>

          {product.stock > 0 && maxAdd > 0 && (
            <div className="qty-row">
              <label htmlFor="qty">Quantity:</label>
              <input id="qty" type="number" min={1} max={maxAdd} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
              <span style={{ fontSize: '0.8rem', color: '#888' }}>
                ({maxAdd} available)
              </span>
            </div>
          )}

          <button onClick={handleAdd} disabled={product.stock === 0 || maxAdd <= 0} className="btn-add" >
            {product.stock === 0
              ? 'Unavailable'
              : maxAdd <= 0
              ? 'Cart is full for this item'
              : 'Add to cart'}
          </button>
        </div>
      </div>
    </div>
  );
}