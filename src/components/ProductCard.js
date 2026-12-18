import { useState } from "react";
import { Link } from "react-router";
import { formatPrice } from "../products";

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product.id);
    setAdded(true);
  };

  return (
    <article className="product-card">
      <Link className="product-image-link" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
        <div className="product-image-wrap">
          <img
            className="product-image"
            src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=720&q=80`}
            alt={product.name}
            loading="lazy"
          />
          {product.tag && <span className="product-tag">{product.tag}</span>}
        </div>
      </Link>
      <div className="product-card-info">
        <div className="product-card-heading">
          <Link className="product-name" to={`/product/${product.id}`}>{product.name}</Link>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>
        <div className="product-card-bottom">
          <span className="product-rating"><span aria-hidden="true">★</span> {product.rating} <span className="review-count">({product.reviews})</span></span>
          <button className="quick-add" type="button" onClick={handleAddToCart} aria-label={`Add ${product.name} to cart`}>{added ? "✓" : "+"}</button>
        </div>
        {added && <p className="quick-add-feedback" role="status">Added to bag</p>}
      </div>
    </article>
  );
}

export default ProductCard;
