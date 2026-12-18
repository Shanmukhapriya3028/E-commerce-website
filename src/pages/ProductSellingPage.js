import { useState } from "react";
import { Link, useParams } from "react-router";
import { formatPrice, getCategoryName } from "../products";

function ProductSellingPage({ products, onAddToCart }) {
  const { productId } = useParams();
  const [added, setAdded] = useState(false);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return <div className="empty-search"><h1>That find has wandered off</h1><p>Have a look at the rest of the collection instead.</p><Link className="button button-dark" to="/shop">Browse everything</Link></div>;
  }

  const handleAddToCart = () => {
    onAddToCart(product.id);
    setAdded(true);
  };

  return (
    <div className="product-detail-page">
      <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to={`/category/${product.category}`}>{getCategoryName(product.category)}</Link><span>/</span><span>{product.name}</span></div>
      <div className="product-detail">
        <div className="detail-image-wrap">
          <img src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=1200&q=85`} alt={product.name} />
          {product.tag && <span className="product-tag detail-tag">{product.tag}</span>}
        </div>
        <div className="detail-copy">
          <span className="eyebrow">{getCategoryName(product.category).toUpperCase()} · A MORROW FAVOURITE</span>
          <h1>{product.name}</h1>
          <div className="detail-rating"><span aria-hidden="true">★</span> {product.rating} <span>({product.reviews} kind words)</span></div>
          <p className="detail-price">{formatPrice(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <div className="detail-option"><span>Details</span><strong>{product.color}</strong></div>
          <button className="button button-dark add-to-bag" type="button" onClick={handleAddToCart}>
            {added ? "Added to your bag ✓" : "Add to bag"} <span>{formatPrice(product.price)}</span>
          </button>
          {added && <p className="added-message" role="status">A good choice. Your bag is ready when you are.</p>}
          <div className="delivery-note"><span aria-hidden="true">↗</span><p><strong>A little extra, on us</strong><br />Complimentary shipping when your order is over $75.</p></div>
          <div className="detail-footnote">Thoughtfully chosen. Made for everyday. Packed with care.</div>
        </div>
      </div>
    </div>
  );
}

export default ProductSellingPage;
