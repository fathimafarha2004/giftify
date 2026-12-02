import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star, Sparkles } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const liked = isWishlisted(product.id);
  const discountPct =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.slug}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discountPct > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#d94e6f] text-white text-[11px] font-bold shadow-sm">
              {discountPct}% OFF
            </span>
          )}
          {!product.inStock && (
            <span className="px-2.5 py-1 rounded-full bg-[#2c2023] text-white text-[11px] font-bold">
              Out of Stock
            </span>
          )}
        </div>

        <button
          type="button"
          className={`product-wishlist-btn ${liked ? 'active' : ''}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={liked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
        </button>

        <div className="product-quick-actions">
          <button
            type="button"
            className="quick-view-pill"
            onClick={() => setQuickViewProduct(product)}
          >
            <Eye size={14} /> Quick View
          </button>
        </div>
      </div>

      <div className="product-body">
        <div className="product-cat-row">
          <span className="text-[#d94e6f] font-bold uppercase tracking-wider text-[11px]">
            {product.brand}
          </span>
          <span className="product-rating">
            <Star size={13} fill="#f4a63a" color="#f4a63a" /> {Number(product.rating).toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <Link to={`/product/${product.slug}`} className="product-title">
          {product.name}
        </Link>

        <p className="text-xs text-[#59474b] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="flex items-center justify-between pt-1">
          <span className={`text-[11px] font-bold ${product.inStock ? 'text-[#2e8b61]' : 'text-[#c9344f]'}`}>
            {product.inStock ? '● In Stock' : '● Out of Stock'}
          </span>
          {product.customType && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9c2b48]">
              <Sparkles size={11} /> 3D Preview
            </span>
          )}
        </div>

        <div className="product-price-row">
          <span className="product-price">{formatLKR(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="product-price-old">{formatLKR(product.originalPrice)}</span>
          )}
        </div>

        <div className="product-card-footer">
          <button
            type="button"
            disabled={!product.inStock}
            className={`btn btn-primary btn-sm flex-1 ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={() => addToCart(product, 1, null, true)}
          >
            <ShoppingBag size={14} /> {product.inStock ? 'Add to Cart' : 'Unavailable'}
          </button>
          <Link to={`/product/${product.slug}`} className="btn btn-secondary btn-sm">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
