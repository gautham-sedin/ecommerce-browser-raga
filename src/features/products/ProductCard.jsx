import { Link } from 'react-router-dom';
import { getStockStatus } from './stockUtils';
import { useCart } from '../cart/useCart';

export default function ProductCard({ product, view }) {
    const { add, cartItems } = useCart();
    const { label, cls } = getStockStatus(product.stock);

    const inCart = cartItems.find((i) => i.id === product.id);
    const cartQty = inCart ? inCart.quantity : 0;
    const canAdd = cartQty < product.stock;

    function handleAdd() {
        if(canAdd) add(product, 1);
    }

    return (
        <div className={`product-card ${view === 'list' ? 'product-card--list' : ''}`}>
            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.title} className="product-img" />
            </Link>

            <div className="product-info">
                <Link to={`/product/${product.id}`} className="product-title">
                    {product.title}
                </Link>

                <p className="product-price">${product.price.toFixed(2)}</p>

                <span className={`stock-badge ${cls}`}>{label}</span>

                <button onClick={handleAdd} disabled={!canAdd} className="btn-add" >
                {product.stock === 0 ? 'Unavailable' : 'Add to cart'}
                </button>
            </div>
        </div>
    );
}