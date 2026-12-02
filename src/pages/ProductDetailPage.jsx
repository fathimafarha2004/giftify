import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingBag, Sparkles, Check, Truck, ShieldCheck, ArrowLeft, Zap } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = products.find((p) => p.slug === slug) || products[0];

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || 'Standard');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'Standard');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedImage(product.image);
    setSelectedColor(product.colors?.[0] || 'Standard');
    setSelectedSize(product.sizes?.[0] || 'Standard');
    setQty(1);
    window.scrollTo(0, 0);
  }, [product]);

  const liked = isWishlisted(product.id);
  const related = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.recipient === product.recipient))
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, qty, { color: selectedColor, size: selectedSize }, false);
    navigate('/checkout');
  };

  return (
    <div className="section-sm">
      <div className="container">
        <div className="mb-5">
          <Link to="/shop" className="btn btn-ghost btn-sm pl-0">
            <ArrowLeft size={15} /> Back to Shop
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Gallery */}
          <div>
            <div className="card overflow-hidden rounded-3xl aspect-square bg-[#fdf5ef]">
              <img src={selectedImage} alt={product.name} className="w-full h-full object-cover" />
            </div>

            {product.gallery && product.gallery.length > 1 && (
              <div className="flex gap-3 mt-3.5">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 ${
                      selectedImage === imgUrl ? 'border-[#d94e6f]' : 'border-[#f0dfd9]'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="badge badge-rose">{product.brand}</span>
              <span className="badge badge-peach">{product.categoryLabel}</span>
              <span className={`badge ${product.inStock ? 'badge-success' : 'bg-[#2c2023] text-white'}`}>
                {product.inStock ? `In Stock (${product.stockQty} available)` : 'Out of Stock'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-semibold">{product.name}</h1>

            <div className="flex items-center gap-2.5">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="#f4a63a" color="#f4a63a" />
                ))}
              </div>
              <span className="font-bold text-sm">{Number(product.rating).toFixed(1)}</span>
              <span className="text-sm text-[#8a7579]">({product.reviewCount} customer reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 py-1">
              <span className="text-3xl font-bold text-[#9c2b48]">{formatLKR(product.price)}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-lg text-[#8a7579] line-through">{formatLKR(product.originalPrice)}</span>
              )}
            </div>

            <p className="text-[#59474b] text-base">{product.description}</p>

            {/* Colours */}
            {product.colors?.length > 0 && (
              <div>
                <span className="field-label">Available Colours</span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                        selectedColor === c ? 'bg-[#d94e6f] text-white border-[#d94e6f]' : 'bg-white border-[#f0dfd9]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div>
                <span className="field-label">Available Sizes</span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedSize(s)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                        selectedSize === s ? 'bg-[#2c2023] text-white border-[#2c2023]' : 'bg-white border-[#f0dfd9]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <ul className="space-y-1.5 text-sm text-[#59474b]">
              {(product.details || []).map((detail) => (
                <li key={detail} className="flex items-center gap-2">
                  <Check size={15} color="#2e8b61" /> {detail}
                </li>
              ))}
            </ul>

            {product.customType && (
              <Link
                to={`/personalize?type=${product.customType}`}
                className="btn btn-peach self-start"
              >
                <Sparkles size={16} /> Customize Photo &amp; Quote in 3D Preview
              </Link>
            )}

            <div className="flex gap-3 items-center flex-wrap pt-2">
              <div className="inline-flex items-center border border-[#f0dfd9] rounded-full px-4 py-2 gap-4 bg-white">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
                <strong className="min-w-[20px] text-center">{qty}</strong>
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">+</button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                className={`btn btn-primary btn-lg flex-1 min-w-[170px] ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => addToCart(product, qty, { color: selectedColor, size: selectedSize }, true)}
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>

              <button
                type="button"
                disabled={!product.inStock}
                className={`btn btn-secondary btn-lg ${!product.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handleBuyNow}
              >
                <Zap size={16} /> Buy Now
              </button>

              <button
                type="button"
                className="btn btn-secondary p-3.5"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Save to wishlist"
              >
                <Heart size={20} fill={liked ? '#d94e6f' : 'none'} color={liked ? '#d94e6f' : 'currentColor'} />
              </button>
            </div>

            <div className="card p-4 bg-[#fdf5ef] grid sm:grid-cols-2 gap-3 text-xs text-[#59474b]">
              <div className="flex items-center gap-2"><Truck size={17} color="#d94e6f" /> Same-day Colombo &amp; islandwide delivery</div>
              <div className="flex items-center gap-2"><ShieldCheck size={17} color="#2e8b61" /> Cash on Delivery &amp; LankaQR accepted</div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <h2 className="section-title mb-6">Related Gifts</h2>
          <div className="products-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
