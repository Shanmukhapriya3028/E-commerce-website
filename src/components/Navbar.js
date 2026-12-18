import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";

function Navbar({ cartCount }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/shop${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
  };

  return (
    <>
      <div className="announcement-bar">A little something extra: free shipping on orders over $75</div>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/">morrow<span>.</span></Link>
          <nav className="primary-nav" aria-label="Main navigation">
            <NavLink to="/shop">Shop all</NavLink>
            <NavLink to="/category/home">Home</NavLink>
            <NavLink to="/category/style">Style</NavLink>
            <NavLink to="/category/beauty">Self care</NavLink>
          </nav>
          <div className="header-actions">
            <form className="search-form" role="search" onSubmit={handleSearch}>
              <button type="submit" aria-label="Search products">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
              </button>
              <input aria-label="Search products" placeholder="Search finds" value={search} onChange={(event) => setSearch(event.target.value)} />
            </form>
            <Link className="cart-link" to="/cart" aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8Z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>
              <span className="cart-label">Bag</span>
              <span className="cart-count">{cartCount}</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
