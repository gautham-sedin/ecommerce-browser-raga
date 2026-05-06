import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './productsSlice';
import { useInfiniteScroll } from './useInfiniteScroll';
import ProductCard from './ProductCard';

const PAGE_SIZE = 8;

export default function ProductListPage() {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector((state) => state.products);

    const [view, setView] = useState('grid');
    const [category, setCategory] = useState('all');
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);

    useEffect(() => {
        if(status === 'idle') {
            dispatch(fetchProducts());
        }
    }, [status, dispatch]);

    useEffect(() => {
        setPage(1);
    }, [category, query]);

    const categories = ['all', ...new Set(items.map((p) => p.category))];

    const filtered = items
        .filter((p) => category === 'all' || p.category === category)
        .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

    const visible = filtered.slice(0, page * PAGE_SIZE);

    const loadMore = useCallback(() => {
        if(visible.length < filtered.length) {
            setPage((p) => p + 1);
        }
    }, [visible.length, filtered.length]);

    const sentinelRef = useInfiniteScroll(loadMore);

    if(status === 'loading') return <p>Loading products...</p>;
    if (status === 'failed')  return <p>Error: {error}</p>;

    return (
    <div>
      <div className="controls">
        <input type="text" placeholder="Search products..." value={query} onChange={(e) => setQuery(e.target.value)} />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>

        <button onClick={() => setView((v) => (v === 'grid' ? 'list' : 'grid'))}>
          {view === 'grid' ? 'List view' : 'Grid view'}
        </button>
      </div>

      <p style={{ color: '#666', fontSize: '0.85rem' }}>
        Showing {visible.length} of {filtered.length} products
      </p>

      <div className={view === 'grid' ? 'product-grid' : 'product-list'}>
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} view={view} />
        ))}
      </div>

      <div ref={sentinelRef} style={{ height: 1 }} />

      {visible.length >= filtered.length && filtered.length > 0 && (
        <p style={{ textAlign: 'center', color: '#999', marginTop: '1rem' }}>
          All products loaded
        </p>
      )}
    </div>
  );
}