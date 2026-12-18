import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import { categories } from "../products";

function Home({ products, onAddToCart }) {
  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">GOOD THINGS, CHOSEN WELL</span>
          <h1>Make room for<br /><em>everyday lovely.</em></h1>
          <p>Thoughtful pieces for slower mornings, softer spaces and all the little moments in between.</p>
          <Link className="button button-dark" to="/shop">Explore the collection <span aria-hidden="true">→</span></Link>
          <div className="hero-note"><span className="hero-note-star">✳</span> Considered design. Feel-good finds. Made to be lived with.</div>
        </div>
        <div className="hero-image" role="img" aria-label="Sunlit, thoughtfully styled living space">
          <div className="hero-image-caption"><span>THE SLOW LIVING EDIT</span><span>01 / 04</span></div>
        </div>
        <div className="hero-side-note">A LITTLE MORE YOU, EVERY DAY</div>
      </section>

      <section className="section category-section">
        <div className="section-heading">
          <div><span className="eyebrow">A GOOD PLACE TO START</span><h2>Find your kind of lovely</h2></div>
          <Link className="text-link" to="/shop">Shop everything <span aria-hidden="true">→</span></Link>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link className={`category-card category-card-${index + 1}`} to={`/category/${category.slug}`} key={category.slug}>
              <img src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=750&q=80`} alt="" loading="lazy" />
              <span className="category-card-label">{category.name}<span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section picks-section">
        <div className="section-heading">
          <div><span className="eyebrow">THE GOOD STUFF</span><h2>Little things, loved a lot</h2></div>
          <Link className="text-link" to="/shop">See all finds <span aria-hidden="true">→</span></Link>
        </div>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />)}
        </div>
      </section>

      <section className="promise-strip">
        <div><span className="promise-icon">✳</span><strong>Picked with purpose</strong><span>Fewer, better things for everyday life.</span></div>
        <div><span className="promise-icon">♡</span><strong>Made to feel good</strong><span>Considered details, honest materials.</span></div>
        <div><span className="promise-icon">↗</span><strong>Here for the long run</strong><span>Pieces you’ll reach for again and again.</span></div>
      </section>

      <section className="closing-banner">
        <div><span className="eyebrow">YOUR NEXT FAVOURITE THING</span><h2>Good finds are<br />just around the corner.</h2></div>
        <Link className="button button-light" to="/shop">Take a look <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  );
}

export default Home;
