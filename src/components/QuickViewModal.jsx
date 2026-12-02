import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Star, Heart, ShoppingBag, Sparkles, Check } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();
  const [qty, setQty] = useState(1);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const liked = isWishlisted(product.id);

  const close = () => {
    setQty(1);
    setQuickViewProduct(null);
  };

  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={close} aria-label="Close quick view">
          <X size={18} />
        </button>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          }}
        >
          <div style={{ background: 'var(--bg-ivory)', minHeight: '340px' }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="badge badge-rose">{product.categoryLabel}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.84rem', fontWeight: 700, color: '#d9822b' }}>
                <Star size={14} fill="#f4a63a" color="#f4a63a" /> {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <h2 style={{ fontSize: '1.9rem' }}>{product.name}</h2>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--rose-deep)' }}>
                {formatLKR(product.price)}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '0.96rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  {formatLKR(product.originalPrice)}
                </span>
              )}
            </div>

            <p style={{ fontSize: '0.92rem', color: 'var(--text-body)' }}>{product.description}</p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem', color: 'var(--text-body)' }}>
              {product.details.slice(0, 3).map((d) => (
                <li key={d} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Check size={14} color="#2e8b61" /> {d}
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1.5px solid var(--border-soft)',
                  borderRadius: 'var(--radius-pill)',
                  padding: '4px 10px',
                  gap: '12px',
                }}
              >
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  −
                </button>
                <strong style={{ minWidth: '18px', textAlign: 'center' }}>{qty}</strong>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  addToCart(product, qty, null, true);
                  close();
                }}
              >
                <ShoppingBag size={16} /> Add to Cart
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                style={{ padding: '12px' }}
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
              >
                <Heart size={18} fill={liked ? '#d94e6f' : 'none'} color={liked ? '#d94e6f' : 'currentColor'} />
              </button>
            </div>

            <div style={{ display: 'flex', gap: '12px', paddingTop: '8px', borderTop: '1px solid var(--border-soft)', flexWrap: 'wrap' }}>
              <Link to={`/product/${product.slug}`} onClick={close} className="btn btn-ghost btn-sm">
                View Full Product Details →
              </Link>
              {product.personalizable && (
                <Link to={`/personalize?product=${product.slug}`} onClick={close} className="btn btn-peach btn-sm">
                  <Sparkles size={14} /> Personalize This Gift
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

