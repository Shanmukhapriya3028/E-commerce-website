import { useState } from "react";
import { Link, Route, Routes } from "react-router";
import "./App.css";
import Navbar from "./components/Navbar";
import CartPage from "./pages/CartPage";
import CategoriesPage from "./pages/CategoriesPage";
import Home from "./pages/Home";
import MultipleProductPage from "./pages/MultipleProductPage";
import ProductSellingPage from "./pages/ProductSellingPage";
import { products } from "./products";

function App() {
  const [cart, setCart] = useState([]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const addToCart = (productId, quantity = 1) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.productId === productId);
      if (existingItem) {
        return currentCart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...currentCart, { productId, quantity }];
    });
  };

  const updateQuantity = (productId, quantity) => {
    setCart((currentCart) =>
      quantity < 1
        ? currentCart.filter((item) => item.productId !== productId)
        : currentCart.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          )
    );
  };

  return (
    <div className="app">
      <Navbar cartCount={cartCount} />
      <main>
        <Routes>
          <Route path="/" element={<Home products={products} onAddToCart={addToCart} />} />
          <Route path="/shop" element={<CategoriesPage products={products} onAddToCart={addToCart} />} />
          <Route path="/category/:category" element={<MultipleProductPage products={products} onAddToCart={addToCart} />} />
          <Route path="/product/:productId" element={<ProductSellingPage products={products} onAddToCart={addToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} products={products} onUpdateQuantity={updateQuantity} onCheckout={() => setCart([])} />} />
          <Route path="*" element={<Home products={products} onAddToCart={addToCart} />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <Link className="brand brand-footer" to="/">morrow<span>.</span></Link>
        <p>Thoughtful finds for everyday living.</p>
        <span>© {new Date().getFullYear()} Morrow Market</span>
      </footer>
    </div>
  );
}

export default App;
