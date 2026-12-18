import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import ProductCard from "../components/ProductCard";
import { categories } from "../products";

function CategoriesPage({ products, onAddToCart }) {
  const [searchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState("featured");
  const search = (searchParams.get("search") || "").trim().toLowerCase();
  const filteredProducts = products
    .filter((product) => `${product.name} ${product.description}`.toLowerCase().includes(search))
    .sort((first, second) => {
      if (sortBy === "price-low") return first.price - second.price;
      if (sortBy === "price-high") return second.price - first.price;
      return 0;
    });

  return (
    <div className="listing-page">
      <div className="listing-intro">
        <span className="eyebrow">{search ? "A FEW GOOD MATCHES" : "THE MORROW EDIT"}</span>
        <h1>{search ? `Results for “${searchParams.get("search")}”` : "Considered things, for everyday"}</h1>
        <p>Good design, useful details and little joys for the everyday.</p>
      </div>
      <div className="shop-categories">
        <Link className="category-pill active" to="/shop">Everything</Link>
        {categories.map((category) => <Link className="category-pill" to={`/category/${category.slug}`} key={category.slug}>{category.name}</Link>)}
      </div>
      <div className="listing-toolbar">
        <span>{filteredProducts.length} thoughtfully chosen {filteredProducts.length === 1 ? "find" : "finds"}</span>
        <label className="sort-control">Sort by
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </label>
      </div>
      {filteredProducts.length ? (
        <div className="product-grid listing-grid">
          {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />)}
        </div>
      ) : (
        <div className="empty-search"><span className="empty-icon">⌕</span><h2>No finds this time</h2><p>Try a different search, or browse all of our thoughtful finds.</p><Link className="button button-dark" to="/shop">Browse everything</Link></div>
      )}
    </div>
  );
}

export default CategoriesPage;
