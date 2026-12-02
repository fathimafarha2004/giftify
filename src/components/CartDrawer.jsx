import React from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeFromCart,
  } = useStore();

  if (!cartDrawerOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={() => setCartDrawerOpen(false)}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()} aria-label="Shopping Cart">
        <div className="px-6 py-5 border-b border-[#f0dfd9] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} color="#d94e6f" />
            <h2 className="text-xl font-display font-semibold">Your Gift Bag ({cartCount})</h2>
          </div>
          <button type="button" onClick={() => setCartDrawerOpen(false)} aria-label="Close cart drawer" className="p-1.5">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3.5">
          {cart.length === 0 ? (
            <div className="text-center py-12 px-4">
              <p className="font-display text-2xl mb-2">Your gift bag is empty</p>
              <p className="text-sm text-[#59474b] mb-5">
                Explore cosmetics, chocolates, 3D customized gifts, or build your own bouquet.
              </p>
              <Link to="/shop" className="btn btn-primary btn-sm" onClick={() => setCartDrawerOpen(false)}>
                Browse Gifts
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.uid} className="card p-3 flex gap-3 items-start">
                <img
                  src={item.personalization?.uploadedImage || item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm leading-snug">{item.name}</div>
                  {item.type === 'custom-bouquet' && item.customBouquet && (
                    <div className="text-xs text-[#59474b] mt-1">
                      {item.customBouquet.size.name} • {item.customBouquet.chocolates.map((c) => c.name).join(', ')}
                    </div>
                  )}
                  {item.personalization && (
                    <div className="text-xs text-[#9c2b48] mt-1 flex items-center gap-1">
                      <Sparkles size={12} /> {item.personalization.color} • &ldquo;{item.personalization.quote || item.personalization.engravingText}&rdquo;
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-2.5">
                    <div className="inline-flex items-center border border-[#f0dfd9] rounded-full px-2 py-0.5 gap-2.5 text-xs">
                      <button type="button" onClick={() => updateCartQty(item.uid, item.qty - 1)}>−</button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => updateCartQty(item.uid, item.qty + 1)}>+</button>
                    </div>
                    <strong className="text-sm text-[#9c2b48]">{formatLKR(item.price * item.qty)}</strong>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.uid)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#8a7579]"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="px-6 py-4 bg-white border-t border-[#f0dfd9]">
            <div className="flex justify-between mb-3">
              <span className="text-[#59474b] font-medium">Subtotal</span>
              <strong className="text-lg text-[#9c2b48]">{formatLKR(cartSubtotal)}</strong>
            </div>
            <div className="flex flex-col gap-2">
              <Link to="/checkout" className="btn btn-primary" onClick={() => setCartDrawerOpen(false)}>
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
              <Link to="/cart" className="btn btn-secondary" onClick={() => setCartDrawerOpen(false)}>
                View Full Shopping Cart
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
