import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Sparkles, Tag } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQty, removeFromCart, notify } = useStore();
  const [promoInput, setPromoInput] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const discountAmount = discountApplied ? 500 : 0;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'GIFTIFY500') {
      setDiscountApplied(true);
      notify('Promo code GIFTIFY500 applied (LKR 500 off)!', 'success');
    } else {
      notify('Try promo code GIFTIFY500 for LKR 500 off', 'rose');
    }
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">Review Your Surprises</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>Shopping Cart</h1>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {cart.length === 0 ? (
            <div className="card" style={{ padding: '56px 24px', textAlign: 'center' }}>
              <ShoppingBag size={42} color="#d94e6f" style={{ margin: '0 auto 14px' }} />
              <h2 style={{ fontSize: '1.9rem', marginBottom: '8px' }}>Your Shopping Cart is Empty</h2>
              <p style={{ color: 'var(--text-body)', marginBottom: '22px' }}>
                Explore curated Sri Lankan gifts or design a personalized keepsake box.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/shop" className="btn btn-primary">Shop All Gifts</Link>
                <Link to="/build-box" className="btn btn-secondary">Create Your Own Gift Box</Link>
              </div>
            </div>
          ) : (
            <div className="checkout-layout">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {cart.map((item) => (
                  <div
                    key={item.uid}
                    className="card"
                    style={{
                      padding: '18px',
                      display: 'flex',
                      gap: '18px',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                    }}
                  >
                    <img
                      src={item.personalization?.uploadedImage || item.image}
                      alt={item.name}
                      style={{ width: '96px', height: '96px', borderRadius: '14px', objectFit: 'cover', flexShrink: 0 }}
                    />
                    <div style={{ flex: '1 1 220px' }}>
                      <h3 style={{ fontSize: '1.25rem' }}>{item.name}</h3>
                      {item.type === 'custom-bouquet' && item.customBouquet && (
                        <div style={{ fontSize: '0.82rem', color: 'var(--text-body)', marginTop: '4px' }}>
                          <div>
                            {item.customBouquet.size.name} • {item.customBouquet.boxType.name} • {item.customBouquet.wrap.name}
                          </div>
                          <div>
                            Chocolates: {item.customBouquet.chocolates.map((c) => c.name).join(', ')}
                          </div>
                        </div>
                      )}
                      {item.personalization && (
                        <div style={{ fontSize: '0.82rem', color: 'var(--rose-deep)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          <Sparkles size={13} /> {item.personalization.color || ''} {item.personalization.size ? `• ${item.personalization.size}` : ''} {item.personalization.quote ? `• "${item.personalization.quote}"` : ''}
                        </div>
                      )}
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Unit Price: {formatLKR(item.price)}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          border: '1.5px solid var(--border-soft)',
                          borderRadius: '999px',
                          padding: '5px 12px',
                          gap: '14px',
                        }}
                      >
                        <button type="button" onClick={() => updateCartQty(item.uid, item.qty - 1)}>−</button>
                        <strong>{item.qty}</strong>
                        <button type="button" onClick={() => updateCartQty(item.uid, item.qty + 1)}>+</button>
                      </div>

                      <strong style={{ minWidth: '110px', textAlign: 'right', color: 'var(--rose-deep)', fontSize: '1.05rem' }}>
                        {formatLKR(item.price * item.qty)}
                      </strong>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.uid)}
                        aria-label={`Remove ${item.name}`}
                        style={{ color: 'var(--text-muted)', padding: '6px' }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="card" style={{ padding: '24px', position: 'sticky', top: '128px' }}>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '16px' }}>Order Summary</h2>

                <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px', marginBottom: '18px' }}>
                  <input
                    type="text"
                    className="input"
                    placeholder="Promo code (try GIFTIFY500)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-secondary btn-sm">
                    <Tag size={14} /> Apply
                  </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal</span>
                    <strong>{formatLKR(cartSubtotal)}</strong>
                  </div>
                  {discountApplied && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                      <span>Welcome Code (GIFTIFY500)</span>
                      <strong>− {formatLKR(discountAmount)}</strong>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                    <span>Islandwide Delivery</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingTop: '12px',
                      borderTop: '1.5px solid var(--border-soft)',
                      fontSize: '1.25rem',
                      color: 'var(--rose-deep)',
                      fontWeight: 700,
                    }}
                  >
                    <span>Estimated Total</span>
                    <span>{formatLKR(finalTotal)}</span>
                  </div>
                </div>

                <Link to="/checkout" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '20px' }}>
                  Proceed to Checkout <ArrowRight size={18} />
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

