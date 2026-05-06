import { Routes, Route } from "react-router-dom"
import Navbar from './components/Navbar';
import ProductListPage from './features/products/ProductListPage';
import ProductDetailPage from './features/products/ProductDetailPage';
import CartPage from './features/cart/CartPage';

function App() {

  return (
    <div>
      <Navbar />
      <main style= {{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element = { <ProductListPage /> }/>
          <Route path="/product/:id" element = { <ProductDetailPage /> }/>
          <Route path="/cart" element={ <CartPage /> } />
        </Routes>
      </main>
    </div>
  )
}

export default App
