import { Link, useParams } from "react-router";
import ProductCard from "../components/ProductCard";
import { categories, getCategoryName } from "../products";

function MultipleProductPage({ products, onAddToCart }) {
  const { category } = useParams();
  const categoryExists = categories.some((item) => item.slug === category);
  const categoryProducts = products.filter((product) => product.category === category);

  if (!categoryExists) {
    return <div className="empty-search"><h1>We couldn't find that collection</h1><Link className="button button-dark" to="/shop">Browse everything</Link></div>;
  }

  return (
    <div className="listing-page">
      <div className="listing-intro">
        <span className="eyebrow">A THOUGHTFUL LITTLE COLLECTION</span>
        <h1>{getCategoryName(category)}</h1>
        <p>Everyday favourites, picked to bring a little more joy to your routine.</p>
      </div>
      <div className="listing-toolbar"><span>{categoryProducts.length} {categoryProducts.length === 1 ? "find" : "finds"}</span><Link className="text-link" to="/shop">← All finds</Link></div>
      <div className="product-grid listing-grid">
        {categoryProducts.map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />)}
      </div>
    </div>
  );
}

export default MultipleProductPage;
