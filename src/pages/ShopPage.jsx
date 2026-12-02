import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ShopPage({ presetCategory = null, presetRecipient = null, title = null, subtitle = null }) {
  const { products, categories, occasions, brands } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(presetCategory || searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'all');
  const [selectedOccasion, setSelectedOccasion] = useState(searchParams.get('occasion') || 'all');
  const [selectedRecipient, setSelectedRecipient] = useState(presetRecipient || searchParams.get('recipient') || 'all');
  const [availability, setAvailability] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');
  const [maxPrice, setMaxPrice] = useState(30000);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    if (presetCategory) setSelectedCategory(presetCategory);
    else if (searchParams.get('category')) setSelectedCategory(searchParams.get('category'));
    if (presetRecipient) setSelectedRecipient(presetRecipient);
    if (searchParams.get('brand')) setSelectedBrand(searchParams.get('brand'));
    if (searchParams.get('occasion')) setSelectedOccasion(searchParams.get('occasion'));
    if (searchParams.get('sort')) setSortBy(searchParams.get('sort'));
  }, [searchParams, presetCategory, presetRecipient]);

  const allColors = useMemo(() => {
    const set = new Set();
    products.forEach((p) => (p.colors || []).forEach((c) => set.add(c)));
    return Array.from(set);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (selectedOccasion !== 'all' && !(p.occasions || []).includes(selectedOccasion)) return false;
      if (selectedRecipient !== 'all' && p.recipient !== selectedRecipient && p.recipient !== 'unisex') return false;
      if (availability === 'in-stock' && !p.inStock) return false;
      if (availability === 'out-of-stock' && p.inStock) return false;
      if (selectedColor !== 'all' && !(p.colors || []).includes(selectedColor)) return false;
      if (p.price > maxPrice) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.brand.toLowerCase().includes(q) &&
        !p.categoryLabel.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'popular') list = [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    if (sortBy === 'newest') list = [...list].sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    return list;
  }, [products, query, selectedCategory, selectedBrand, selectedOccasion, selectedRecipient, availability, selectedColor, maxPrice, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory(presetCategory || 'all');
    setSelectedBrand('all');
    setSelectedOccasion('all');
    setSelectedRecipient(presetRecipient || 'all');
    setAvailability('all');
    setSelectedColor('all');
    setMaxPrice(30000);
    setSortBy('featured');
    if (!presetCategory && !presetRecipient) setSearchParams({});
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">Giftify Sri Lanka Catalogue</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.1rem)' }}>
            {title || 'Shop All Gifts & Cosmetics'}
          </h1>
          <p className="section-subtitle">
            {subtitle ||
              'Filter by category, Sri Lankan & international brand, occasion, recipient, colour, availability, and LKR budget.'}
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container shop-layout">
          <aside className="filter-panel" aria-label="Product Filters">
            <div className="flex items-center justify-between mb-4">
              <strong className="flex items-center gap-2 text-sm">
                <SlidersHorizontal size={16} color="#d94e6f" /> Filters
              </strong>
              <button type="button" onClick={resetFilters} className="btn btn-ghost btn-sm text-xs px-2 py-1">
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="field-label" htmlFor="shop-search">Search Products</label>
                <div className="relative">
                  <input
                    id="shop-search"
                    type="search"
                    className="input pr-9"
                    placeholder="Name, brand, keyword..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a7579]" />
                </div>
              </div>

              {!presetCategory && (
                <div>
                  <label className="field-label" htmlFor="cat-select">Category</label>
                  <select id="cat-select" className="select" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                    <option value="all">All Categories</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="field-label" htmlFor="brand-select">Brand</label>
                <select id="brand-select" className="select" value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                  <option value="all">All Brands</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.name}>{b.name} ({b.origin})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="field-label" htmlFor="occ-select">Occasion</label>
                <select id="occ-select" className="select" value={selectedOccasion} onChange={(e) => setSelectedOccasion(e.target.value)}>
                  <option value="all">All Occasions</option>
                  {occasions.map((o) => (
                    <option key={o.id} value={o.slug}>{o.name}</option>
                  ))}
                </select>
              </div>

              {!presetRecipient && (
                <div>
                  <label className="field-label" htmlFor="rec-select">Recipient</label>
                  <select id="rec-select" className="select" value={selectedRecipient} onChange={(e) => setSelectedRecipient(e.target.value)}>
                    <option value="all">Everyone</option>
                    <option value="men">Men</option>
                    <option value="women">Women</option>
                    <option value="unisex">Anyone / Unisex</option>
                  </select>
                </div>
              )}

              <div>
                <label className="field-label" htmlFor="avail-select">Availability</label>
                <select id="avail-select" className="select" value={availability} onChange={(e) => setAvailability(e.target.value)}>
                  <option value="all">All Availability</option>
                  <option value="in-stock">In Stock Only</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>
              </div>

              <div>
                <label className="field-label" htmlFor="color-select">Colour / Finish</label>
                <select id="color-select" className="select" value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
                  <option value="all">All Colours</option>
                  {allColors.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between mb-1.5">
                  <span className="field-label mb-0">Max Price</span>
                  <strong className="text-xs text-[#9c2b48]">{formatLKR(maxPrice)}</strong>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="30000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#d94e6f]"
                />
              </div>
            </div>
          </aside>

          <div>
            <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
              <span className="text-sm text-[#59474b]">
                Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>

              <div className="flex items-center gap-2.5">
                <label htmlFor="sort-select" className="text-sm text-[#8a7579]">Sort by:</label>
                <select
                  id="sort-select"
                  className="select w-auto py-2 px-3.5"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="popular">Popularity</option>
                  <option value="newest">Newest Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="card p-12 text-center">
                <h2 className="text-2xl mb-2">No matching gifts found</h2>
                <p className="text-[#59474b] mb-4">Try clearing one of your filters or increasing your budget range.</p>
                <button type="button" className="btn btn-primary" onClick={resetFilters}>Show All Products</button>
              </div>
            ) : (
              <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(245px, 1fr))' }}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
