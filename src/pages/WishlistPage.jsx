import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { products, wishlist, addToCart } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="section-eyebrow">Saved For Later</div>
            <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>My Wishlist ({savedProducts.length})</h1>
          </div>
          {savedProducts.length > 0 && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => savedProducts.forEach((p) => addToCart(p, 1, null, false))}
            >
              <ShoppingBag size={16} /> Move All to Cart
            </button>
          )}
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {savedProducts.length === 0 ? (
            <div className="card" style={{ padding: '56px 24px', textAlign: 'center' }}>
              <Heart size={42} color="#d94e6f" style={{ margin: '0 auto 12px' }} />
              <h2 style={{ fontSize: '1.85rem', marginBottom: '8px' }}>Your Wishlist is Empty</h2>
              <p style={{ color: 'var(--text-body)', marginBottom: '20px' }}>
                Tap the heart icon on any gift to bookmark ideas for birthdays, weddings, and celebrations.
              </p>
              <Link to="/shop" className="btn btn-primary">Explore Gifts</Link>
            </div>
          ) : (
            <div className="products-grid">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

