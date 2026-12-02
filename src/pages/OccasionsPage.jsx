import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function OccasionsPage() {
  const { slug } = useParams();
  const { occasions, products } = useStore();
  const activeOccasion = slug ? occasions.find((o) => o.slug === slug) : null;

  const occasionGifts = activeOccasion
    ? products.filter((p) => (p.occasions || []).includes(activeOccasion.slug))
    : [];

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">Celebrate Every Milestone</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)' }}>
            {activeOccasion ? `${activeOccasion.name} Gifts` : 'Shop by Occasion'}
          </h1>
          <p className="section-subtitle">
            {activeOccasion
              ? activeOccasion.description
              : 'Pick an occasion to discover curated cosmetics, chocolates, bouquets, and keepsakes for every celebration.'}
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            <Link to="/occasions" className={`btn btn-sm ${!activeOccasion ? 'btn-primary' : 'btn-secondary'}`}>
              All Occasions
            </Link>
            {occasions.map((occ) => (
              <Link
                key={occ.id}
                to={`/occasions/${occ.slug}`}
                className={`btn btn-sm ${activeOccasion?.slug === occ.slug ? 'btn-primary' : 'btn-secondary'}`}
              >
                {occ.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          {activeOccasion ? (
            <>
              <div className="section-header">
                <h2 className="text-2xl font-display font-semibold">
                  Gifts for {activeOccasion.name} ({occasionGifts.length})
                </h2>
                <Link to="/bouquets" className="btn btn-peach btn-sm">
                  <Sparkles size={15} /> Customize a {activeOccasion.name} Bouquet
                </Link>
              </div>
              <div className="products-grid">
                {occasionGifts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          ) : (
            <div className="occasions-grid">
              {occasions.map((occ) => (
                <Link
                  key={occ.id}
                  to={`/occasions/${occ.slug}`}
                  className="occasion-card"
                  style={{ background: occ.accent }}
                >
                  <div className="occasion-thumb">
                    <img src={occ.image} alt={occ.name} />
                  </div>
                  <div className="p-4 bg-white flex-1 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-display font-semibold">{occ.name}</h3>
                      <span className="badge badge-rose">{occ.giftCount} gifts</span>
                    </div>
                    <p className="text-xs text-[#59474b] flex-1">{occ.description}</p>
                    <span className="text-xs font-bold text-[#d94e6f] inline-flex items-center gap-1.5">
                      Browse {occ.name} <ArrowRight size={13} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
