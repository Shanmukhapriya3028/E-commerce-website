import { useState } from "react";
import { Link } from "react-router";
import { formatPrice } from "../products";

function CartPage({ cart, products, onUpdateQuantity, onCheckout }) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const cartItems = cart.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.productId),
  })).filter((item) => item.product);
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const shippingRemaining = Math.max(75 - subtotal, 0);

  const handleCheckout = () => {
    onCheckout();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="cart-page">
        <div className="checkout-success">
          <span className="success-mark">✓</span>
          <span className="eyebrow">A LITTLE SOMETHING TO LOOK FORWARD TO</span>
          <h1>Your demo order is in!</h1>
          <p>Thanks for shopping Morrow. This storefront is a demo, so no payment was taken and nothing will be shipped.</p>
          <Link className="button button-dark" to="/shop">Keep exploring</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-heading">
        <span className="eyebrow">YOUR GOOD THINGS</span>
        <h1>Your bag <span>({cartItems.reduce((total, item) => total + item.quantity, 0)})</span></h1>
      </div>
      {!cartItems.length ? (
        <div className="empty-cart">
          <span className="empty-icon">♡</span>
          <h2>Nothing in your bag just yet</h2>
          <p>There are plenty of lovely things waiting to be found.</p>
          <Link className="button button-dark" to="/shop">Find something lovely <span aria-hidden="true">→</span></Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map(({ product, quantity }) => (
              <article className="cart-item" key={product.id}>
                <Link className="cart-item-image" to={`/product/${product.id}`}>
                  <img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=320&q=75`} alt={product.name} />
                </Link>
                <div className="cart-item-info">
                  <Link className="cart-item-name" to={`/product/${product.id}`}>{product.name}</Link>
                  <span>{product.color}</span>
                  <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                    <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => onUpdateQuantity(product.id, quantity - 1)}>−</button>
                    <span>{quantity}</span>
                    <button type="button" aria-label={`Add one ${product.name}`} onClick={() => onUpdateQuantity(product.id, quantity + 1)}>+</button>
                  </div>
                </div>
                <div className="cart-item-price">
                  <strong>{formatPrice(product.price * quantity)}</strong>
                  <button type="button" onClick={() => onUpdateQuantity(product.id, 0)}>Remove</button>
                </div>
              </article>
            ))}
            <Link className="text-link continue-shopping" to="/shop">← Keep browsing</Link>
          </div>
          <aside className="order-summary">
            <h2>A little summary</h2>
            {shippingRemaining > 0
              ? <p className="shipping-message">You’re {formatPrice(shippingRemaining)} away from complimentary shipping.</p>
              : <p className="shipping-message shipping-unlocked">Lovely — shipping is on us!</p>}
            <div className="shipping-progress"><span style={{ width: `${Math.min((subtotal / 75) * 100, 100)}%` }} /></div>
            <div className="summary-line"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <div className="summary-line"><span>Shipping</span><strong>{shippingRemaining > 0 ? "Calculated at checkout" : "Complimentary"}</strong></div>
            <p className="tax-note">Taxes, if applicable, are calculated at checkout.</p>
            <button className="button button-dark checkout-button" type="button" onClick={handleCheckout}>Place demo order <span aria-hidden="true">→</span></button>
            <p className="demo-note">Demo checkout only — no payment is collected.</p>
          </aside>
        </div>
      )}
    </div>
  );
}

export default CartPage;
