import { Link } from 'react-router-dom';
import { useCart } from '../features/cart/useCart';

export default function Navbar() {
  const { count } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">ShopLite</Link>
      <Link to="/cart" className="nav-cart">
        Cart {count > 0 && <span className="cart-badge">{count}</span>}
      </Link>
    </nav>
  );
}