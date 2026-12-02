import React, { useState, useMemo } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Truck,
  Shield,
} from 'lucide-react';
import Logo from './Logo';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const navigate = useNavigate();
  const { products, cartCount, wishlist, user, setCartDrawerOpen, setWelcomeFinderOpen } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [searchQuery, products]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchFocused(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <>
      <div className="top-announcement">
        <div className="container top-announcement-inner">
          <div className="announcement-text">
            <Truck size={15} color="#be3b5b" />
            <span>
              Islandwide Sri Lankan Delivery • Cosmetics, Chocolates, 3D Personalized Gifts &amp; Custom Bouquets
            </span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#9c2b48] hover:underline"
            >
              <Shield size={13} /> Admin Panel
            </Link>
            <button
              type="button"
              onClick={() => setWelcomeFinderOpen(true)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#d94e6f] hover:underline"
            >
              <Sparkles size={13} /> Gift Finder
            </button>
            <span className="currency-pill" title="Sri Lankan Rupees">
              🇱🇰 LKR (Rs.)
            </span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <div className="header-main">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="mobile-menu-toggle"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu size={20} />
              </button>
              <Link to="/" aria-label="Giftify Home">
                <Logo />
              </Link>
            </div>

            <div className="header-search-wrap">
              <form className="header-search-form" onSubmit={handleSearchSubmit}>
                <input
                  type="search"
                  className="header-search-input"
                  placeholder="Search cosmetics, Ferrero, watches, 3D mugs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  aria-label="Search gifts"
                />
                <button type="submit" className="header-search-btn" aria-label="Search">
                  <Search size={16} />
                </button>
              </form>

              {searchFocused && searchQuery.trim() && (
                <div className="search-dropdown">
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.slug}`}
                        className="search-dropdown-item"
                        onClick={() => setSearchFocused(false)}
                      >
                        <img src={item.image} alt={item.name} />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold truncate">{item.name}</div>
                          <div className="text-xs text-[#9c2b48] font-bold">
                            {item.brand} • {formatLKR(item.price)}
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="p-3 text-xs text-[#8a7579]">
                      No matching products found. Try &ldquo;lipstick&rdquo;, &ldquo;watch&rdquo;, or &ldquo;bouquet&rdquo;.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="header-actions">
              <Link to="/wishlist" className="icon-action-btn" aria-label="Wishlist">
                <Heart size={17} color={wishlist.length ? '#d94e6f' : 'currentColor'} />
                <span className="icon-action-label">Wishlist</span>
                {wishlist.length > 0 && <span className="action-count">{wishlist.length}</span>}
              </Link>

              <Link
                to={user ? '/account' : '/login'}
                className="icon-action-btn"
                aria-label={user ? 'My Account' : 'Login or Register'}
              >
                <User size={17} />
                <span className="icon-action-label">
                  {user ? user.name.split(' ')[0] : 'Login / Register'}
                </span>
              </Link>

              <button
                type="button"
                className="icon-action-btn"
                onClick={() => setCartDrawerOpen(true)}
                aria-label="Open shopping cart"
              >
                <ShoppingBag size={17} />
                <span className="icon-action-label">Cart</span>
                <span className="action-count">{cartCount}</span>
              </button>
            </div>
          </div>

          <nav className="header-nav-bar" aria-label="Primary Navigation">
            <div className="nav-links-row">
              <ul className="nav-list">
                <li>
                  <NavLink to="/" end className="nav-link">Home</NavLink>
                </li>
                <li>
                  <NavLink to="/shop" className="nav-link">Shop</NavLink>
                </li>
                <li>
                  <NavLink to="/cosmetics" className="nav-link">Cosmetics</NavLink>
                </li>
                <li>
                  <NavLink to="/chocolates" className="nav-link">Chocolates</NavLink>
                </li>
                <li>
                  <NavLink to="/bouquets" className="nav-link">Bouquets</NavLink>
                </li>
                <li className="nav-dropdown-wrap">
                  <Link to="/shop" className="nav-link">
                    Gifts <ChevronDown size={15} />
                  </Link>
                  <div className="nav-dropdown-menu">
                    <Link to="/gifts/men" className="nav-dropdown-link">Gifts for Men</Link>
                    <Link to="/gifts/ladies" className="nav-dropdown-link">Gifts for Ladies</Link>
                    <Link to="/gifts/common" className="nav-dropdown-link">Common Gifts</Link>
                    <Link to="/occasions" className="nav-dropdown-link">Shop by Occasion</Link>
                    <Link to="/personalize" className="nav-dropdown-link font-bold text-[#d94e6f]">
                      3D Mugs &amp; Photo Frames
                    </Link>
                  </div>
                </li>
                <li>
                  <NavLink to="/about" className="nav-link">About Us</NavLink>
                </li>
                <li>
                  <NavLink to="/contact" className="nav-link">Contact</NavLink>
                </li>
              </ul>

              <div className="flex items-center gap-2 py-1.5">
                <Link to="/personalize" className="nav-link nav-link-highlight">
                  <Sparkles size={15} /> 3D Mugs &amp; Frames
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <Logo />
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-1.5">
                <X size={22} />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              <Link to="/" className="nav-link" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link to="/shop" className="nav-link" onClick={() => setMobileOpen(false)}>Shop All</Link>
              <Link to="/cosmetics" className="nav-link" onClick={() => setMobileOpen(false)}>Cosmetics</Link>
              <Link to="/chocolates" className="nav-link" onClick={() => setMobileOpen(false)}>Chocolates</Link>
              <Link to="/bouquets" className="nav-link" onClick={() => setMobileOpen(false)}>Chocolate Bouquets</Link>
              <Link to="/gifts/men" className="nav-link" onClick={() => setMobileOpen(false)}>Gifts for Men</Link>
              <Link to="/gifts/ladies" className="nav-link" onClick={() => setMobileOpen(false)}>Gifts for Ladies</Link>
              <Link to="/gifts/common" className="nav-link" onClick={() => setMobileOpen(false)}>Common Gifts</Link>
              <Link to="/occasions" className="nav-link" onClick={() => setMobileOpen(false)}>Shop by Occasion</Link>
              <Link to="/personalize" className="nav-link nav-link-highlight" onClick={() => setMobileOpen(false)}>
                <Sparkles size={15} /> 3D Mugs &amp; Photo Frames
              </Link>
              <Link to="/gift-finder" className="nav-link" onClick={() => setMobileOpen(false)}>Gift Recommendation Finder</Link>
              <Link to="/admin" className="nav-link font-bold text-[#9c2b48]" onClick={() => setMobileOpen(false)}>Admin Dashboard</Link>
              <Link to="/about" className="nav-link" onClick={() => setMobileOpen(false)}>About Us</Link>
              <Link to="/contact" className="nav-link" onClick={() => setMobileOpen(false)}>Contact Us</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
