import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Gift, Star, Tag, Award, Box } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { products, categories, occasions, brands, setWelcomeFinderOpen } = useStore();

  const featured = products.filter((p) => p.isFeatured).slice(0, 4);
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const specialOffers = products.filter((p) => p.originalPrice && p.originalPrice > p.price).slice(0, 4);

  const REVIEWS = [
    { id: 'r1', name: 'Kavindi Fernando', location: 'Colombo 05', avatar: 'KF', product: '3D Customized Ceramic Mug', comment: 'Seeing my photo wrapped around the 3D mug before ordering gave me total confidence! Delivered to Havelock Town within 24 hours.' },
    { id: 'r2', name: 'Dilshan Perera', location: 'Kandy', avatar: 'DP', product: 'Ferrero & Blush Rose Bouquet', comment: 'Used the bouquet customizer for our anniversary with fairy lights and Ferrero Rocher. My wife loved it!' },
    { id: 'r3', name: 'Nadeesha Jayawardena', location: 'Galle', avatar: 'NJ', product: 'Spa Ceylon Botanical Ritual', comment: 'Genuine Sri Lankan and international brands in one place. Cash on Delivery to Galle worked smoothly.' },
    { id: 'r4', name: 'Ashan Wijesinghe', location: 'Nugegoda', avatar: 'AW', product: 'Fossil Chronograph Watch', comment: 'The Gift Recommendation wizard helped me pick the exact watch and perfume within my budget in under a minute.' },
  ];

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-banner animate-fade-up">
            <div className="hero-content">
              <span className="hero-pill">
                <Sparkles size={14} /> Sri Lanka’s Cosmetics, Gifts &amp; 3D Bouquet Studio
              </span>
              <h1 className="hero-title">Make Every Moment Special.</h1>
              <p className="hero-desc">
                Discover luxury cosmetics, international &amp; Ceylon chocolates, custom chocolate bouquets, and 3D personalized keepsakes for everyone you love.
              </p>

              <div className="hero-cta-group">
                <Link to="/shop" className="btn btn-primary btn-lg">
                  Shop All Gifts <ArrowRight size={18} />
                </Link>
                <Link to="/bouquets" className="btn btn-secondary btn-lg">
                  <Gift size={18} /> Customize Bouquet
                </Link>
                <button
                  type="button"
                  onClick={() => setWelcomeFinderOpen(true)}
                  className="btn btn-peach btn-lg"
                >
                  <Sparkles size={18} /> Gift Finder
                </button>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <strong>15,000+</strong>
                  <span>Gifts Delivered Islandwide</span>
                </div>
                <div className="hero-stat">
                  <strong>3D Preview</strong>
                  <span>Custom Mugs &amp; Frames</span>
                </div>
                <div className="hero-stat">
                  <strong>COD &amp; Cards</strong>
                  <span>Sri Lankan Rupees (LKR)</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <img src="/images/hero-gift.jpg" alt="Luxury pink keepsake gift box and fresh roses" />
              <div className="hero-floating-card">
                <div>
                  <div className="text-[11px] font-bold text-[#d94e6f] uppercase tracking-wider">
                    Interactive 3D Studio
                  </div>
                  <div className="font-display text-lg font-bold">
                    3D Photo Mugs &amp; Frames
                  </div>
                </div>
                <Link to="/personalize" className="btn btn-primary btn-sm">
                  Customize Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="section" style={{ background: 'var(--bg-ivory)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Curated Departments</div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-subtitle">
                Organized across Cosmetics, Chocolates, Chocolate Bouquets, Gifts for Men, Gifts for Ladies, Common Gifts &amp; 3D Personalized Keepsakes.
              </p>
            </div>
            <Link to="/shop" className="btn btn-secondary btn-sm">
              View All Products <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={
                  cat.slug === 'chocolate-bouquets'
                    ? '/bouquets'
                    : cat.slug === 'personalized-gifts'
                      ? '/personalize'
                      : `/shop?category=${cat.slug}`
                }
                className="category-card"
              >
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <div className="category-overlay">
                  <span className="text-xs opacity-90 font-semibold">{cat.itemCount} Curated Picks</span>
                  <h3 className="text-white text-2xl mt-1">{cat.name}</h3>
                  <p className="text-xs opacity-85 mt-1">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Editor’s Picks</div>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link to="/shop" className="btn btn-secondary btn-sm">Explore Shop <ArrowRight size={15} /></Link>
          </div>
          <div className="products-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best-Selling Products */}
      <section className="section" style={{ background: 'var(--bg-blush-soft)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Most Loved Across Sri Lanka</div>
              <h2 className="section-title">Best-Selling Products</h2>
            </div>
            <Link to="/shop?sort=popular" className="btn btn-primary btn-sm">View Bestsellers <ArrowRight size={15} /></Link>
          </div>
          <div className="products-grid">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Personalized Gift Section (3D Mugs/Frames + Bouquet Customizer) */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card overflow-hidden grid sm:grid-cols-2 bg-gradient-to-br from-[#fce9ee] to-[#fff5f7] border-[#f3cdd6]">
              <div className="p-7 flex flex-col justify-center gap-3">
                <span className="badge badge-rose self-start"><Box size={12} /> Interactive 3D Studio</span>
                <h3 className="text-3xl font-display font-semibold">3D Customized Mugs &amp; Frames</h3>
                <p className="text-sm text-[#59474b]">
                  Upload your photo, add a custom quote, switch colours, and rotate your gift in real-time 3D before adding to cart.
                </p>
                <Link to="/personalize" className="btn btn-primary btn-sm self-start mt-1">
                  Launch 3D Preview <ArrowRight size={15} />
                </Link>
              </div>
              <div className="min-h-[240px]">
                <img src="/images/prod-tumbler.jpg" alt="3D Customized Ceramic Mug" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="card overflow-hidden grid sm:grid-cols-2 bg-gradient-to-br from-[#ffe9dd] to-[#fff7f2] border-[#f0dfd9]">
              <div className="p-7 flex flex-col justify-center gap-3">
                <span className="badge badge-peach self-start"><Gift size={12} /> Bouquet Customizer</span>
                <h3 className="text-3xl font-display font-semibold">Custom Chocolate Bouquets</h3>
                <p className="text-sm text-[#59474b]">
                  Pick your bouquet size, velvet box, Korean wrap, Ferrero or Lindt chocolates, fairy lights &amp; personal message.
                </p>
                <Link to="/bouquets" className="btn btn-primary btn-sm self-start mt-1">
                  Build Your Bouquet <ArrowRight size={15} />
                </Link>
              </div>
              <div className="min-h-[240px]">
                <img src="/images/cat-flowers.jpg" alt="Customized Chocolate Bouquet" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. New Arrivals */}
      <section className="section" style={{ background: 'var(--bg-ivory)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Just Landed</div>
              <h2 className="section-title">New Arrivals</h2>
            </div>
            <Link to="/shop?sort=newest" className="btn btn-secondary btn-sm">See All New <ArrowRight size={15} /></Link>
          </div>
          <div className="products-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Special Offers & Discounts */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow"><Tag size={13} /> Limited-Time Savings</div>
              <h2 className="section-title">Special Offers &amp; Discounts</h2>
            </div>
            <Link to="/shop" className="btn btn-primary btn-sm">Shop All Deals <ArrowRight size={15} /></Link>
          </div>
          <div className="products-grid">
            {specialOffers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Shop by Occasion (All 13 Occasions) */}
      <section className="section" style={{ background: 'var(--bg-blush-soft)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Every Celebration Covered</div>
              <h2 className="section-title">Shop by Occasion</h2>
              <p className="section-subtitle">
                Select any occasion to view tailored gifts—from Birthdays and Valentine’s Day to Mother’s Day, Father’s Day, Engagement &amp; Christmas.
              </p>
            </div>
            <Link to="/occasions" className="btn btn-secondary btn-sm">All Occasions <ArrowRight size={15} /></Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {occasions.map((occ) => (
              <Link
                key={occ.id}
                to={`/occasions/${occ.slug}`}
                className="occasion-card"
                style={{ backgroundColor: occ.accent }}
              >
                <div className="occasion-thumb">
                  <img src={occ.image} alt={occ.name} loading="lazy" />
                </div>
                <div className="p-3.5 bg-white flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-display font-semibold">{occ.name}</h3>
                    <span className="text-[11px] text-[#8a7579]">{occ.giftCount} gifts</span>
                  </div>
                  <ArrowRight size={14} color="#d94e6f" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Popular Brands Section */}
      <section className="section-sm">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow"><Award size={13} /> Authentic Local &amp; Global Labels</div>
              <h2 className="section-title">Popular Brands</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                to={`/shop?brand=${encodeURIComponent(brand.name)}`}
                className="card p-4 text-center hover:border-[#d94e6f] transition"
              >
                <div className="font-display text-xl font-bold text-[#2c2023]">{brand.name}</div>
                <div className="text-[11px] font-semibold text-[#d94e6f] mt-0.5">{brand.origin}</div>
                <div className="text-xs text-[#8a7579] mt-1">{brand.tagline}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Customer Reviews */}
      <section className="section" style={{ background: 'var(--bg-ivory)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">Verified Sri Lankan Buyers</div>
              <h2 className="section-title">Customer Reviews &amp; Testimonials</h2>
            </div>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((rev) => (
              <div key={rev.id} className="review-card">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={15} fill="#f4a63a" color="#f4a63a" />
                  ))}
                </div>
                <p className="text-sm text-[#59474b] flex-1">&ldquo;{rev.comment}&rdquo;</p>
                <div className="text-xs text-[#9c2b48] font-semibold">Purchased: {rev.product}</div>
                <div className="flex items-center gap-3 pt-2.5 border-t border-[#f0dfd9]">
                  <div className="reviewer-avatar">{rev.avatar}</div>
                  <div>
                    <div className="font-bold text-sm">{rev.name}</div>
                    <div className="text-xs text-[#8a7579]">{rev.location} • Verified</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
