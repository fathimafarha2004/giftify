import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X, ArrowRight, RotateCcw, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatLKR } from '../data/catalog';

const RECIPIENTS = ['Boyfriend', 'Girlfriend', 'Husband', 'Wife', 'Mother', 'Father', 'Sister', 'Brother', 'Friend', 'Other'];
const OCCASION_CHOICES = [
  { label: 'Birthday', slug: 'birthday' },
  { label: 'Anniversary', slug: 'anniversary' },
  { label: "Valentine's Day", slug: 'valentines-day' },
  { label: 'Graduation', slug: 'graduation' },
  { label: 'Thank You', slug: 'thank-you' },
  { label: 'Wedding', slug: 'wedding' },
  { label: 'Other', slug: 'other-occasions' },
];
const BUDGETS = [
  { id: 'under-1000', label: 'Below Rs. 1,000', min: 0, max: 1000 },
  { id: '1000-3000', label: 'Rs. 1,000–3,000', min: 1000, max: 3000 },
  { id: '3000-5000', label: 'Rs. 3,000–5,000', min: 3000, max: 5000 },
  { id: '5000-10000', label: 'Rs. 5,000–10,000', min: 5000, max: 10000 },
  { id: 'above-10000', label: 'Above Rs. 10,000', min: 10000, max: 999999 },
];
const GIFT_TYPES = [
  { id: 'cosmetics', label: 'Cosmetics' },
  { id: 'chocolates', label: 'Chocolates' },
  { id: 'bouquets', label: 'Bouquets' },
  { id: 'clothes', label: 'Clothes' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'personalized', label: 'Personalized Gifts' },
  { id: 'any', label: 'Any Gift' },
];

export function GiftFinderContent({ onClose }) {
  const { products, user, addToCart } = useStore();
  const [recipient, setRecipient] = useState('Girlfriend');
  const [occasion, setOccasion] = useState('birthday');
  const [budgetId, setBudgetId] = useState('3000-5000');
  const [giftType, setGiftType] = useState('any');
  const [showResults, setShowResults] = useState(false);

  const selectedBudget = BUDGETS.find((b) => b.id === budgetId) || BUDGETS[2];

  const recommendations = useMemo(() => {
    const isMenRecipient = ['Boyfriend', 'Husband', 'Father', 'Brother'].includes(recipient);
    const isWomenRecipient = ['Girlfriend', 'Wife', 'Mother', 'Sister'].includes(recipient);

    const scored = products
      .filter((p) => p.inStock)
      .map((p) => {
        let score = 0;
        if (p.price >= selectedBudget.min && p.price <= selectedBudget.max) score += 4;
        if (p.occasions?.includes(occasion)) score += 3;

        if (isMenRecipient && (p.recipient === 'men' || p.recipient === 'unisex')) score += 2;
        if (isWomenRecipient && (p.recipient === 'women' || p.recipient === 'unisex')) score += 2;
        if (recipient === 'Friend' || recipient === 'Other') score += 1;

        if (giftType === 'any') score += 1;
        else if (giftType === 'cosmetics' && p.category === 'cosmetics') score += 4;
        else if (giftType === 'chocolates' && p.category === 'chocolates') score += 4;
        else if (giftType === 'bouquets' && p.category === 'chocolate-bouquets') score += 4;
        else if (giftType === 'clothes' && p.subCategory?.toLowerCase().includes('dress')) score += 4;
        else if (giftType === 'accessories' && ['Watches', 'Purses & Wallets', 'Handbags & Purses', 'Earrings', 'Chains & Necklaces', 'Rings', 'Purses'].includes(p.subCategory)) score += 4;
        else if (giftType === 'personalized' && p.personalizable) score += 4;

        return { product: p, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 6).map((s) => s.product);
  }, [products, recipient, occasion, selectedBudget, giftType]);

  return (
    <div>
      <div className="mb-5">
        <span className="badge badge-rose mb-2">
          <Sparkles size={13} /> Smart Gift Concierge
        </span>
        <h2 className="font-display text-3xl font-semibold text-[#2c2023]">
          {user ? `Welcome, ${user.name.split(' ')[0]}! ` : ''}What is the special occasion you are shopping for?
        </h2>
        <p className="text-sm text-[#59474b] mt-1">
          Tell us who you’re celebrating and your LKR budget—we’ll handpick the best matches right away.
        </p>
      </div>

      {!showResults ? (
        <div className="space-y-5">
          <div>
            <label className="field-label">1. Who are you buying a gift for?</label>
            <div className="flex flex-wrap gap-2">
              {RECIPIENTS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRecipient(r)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                    recipient === r
                      ? 'bg-[#d94e6f] text-white border-[#d94e6f]'
                      : 'bg-white text-[#59474b] border-[#f0dfd9] hover:border-[#d94e6f]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="field-label">2. What is the occasion?</label>
            <div className="flex flex-wrap gap-2">
              {OCCASION_CHOICES.map((o) => (
                <button
                  key={o.slug}
                  type="button"
                  onClick={() => setOccasion(o.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                    occasion === o.slug
                      ? 'bg-[#d94e6f] text-white border-[#d94e6f]'
                      : 'bg-white text-[#59474b] border-[#f0dfd9] hover:border-[#d94e6f]'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="field-label">3. What is your preferred budget?</label>
            <div className="flex flex-wrap gap-2">
              {BUDGETS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBudgetId(b.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                    budgetId === b.id
                      ? 'bg-[#d94e6f] text-white border-[#d94e6f]'
                      : 'bg-white text-[#59474b] border-[#f0dfd9] hover:border-[#d94e6f]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="field-label">4. What type of gift are you interested in?</label>
            <div className="flex flex-wrap gap-2">
              {GIFT_TYPES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGiftType(g.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                    giftType === g.id
                      ? 'bg-[#d94e6f] text-white border-[#d94e6f]'
                      : 'bg-white text-[#59474b] border-[#f0dfd9] hover:border-[#d94e6f]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <button type="button" onClick={() => setShowResults(true)} className="btn btn-primary">
              Show My Gift Recommendations <ArrowRight size={16} />
            </button>
            {onClose && (
              <button type="button" onClick={onClose} className="btn btn-secondary">
                Browse Store Instead
              </button>
            )}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#fdf5ef] p-3.5 rounded-xl border border-[#f0dfd9] mb-4">
            <div className="text-xs sm:text-sm text-[#59474b]">
              Showing top gifts for <strong>{recipient}</strong> •{' '}
              <strong>{OCCASION_CHOICES.find((o) => o.slug === occasion)?.label}</strong> •{' '}
              <strong>{selectedBudget.label}</strong> •{' '}
              <strong>{GIFT_TYPES.find((g) => g.id === giftType)?.label}</strong>
            </div>
            <button
              type="button"
              onClick={() => setShowResults(false)}
              className="btn btn-secondary btn-sm"
            >
              <RotateCcw size={13} /> Change Preferences
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((item) => (
              <div key={item.id} className="card overflow-hidden flex flex-col">
                <Link to={`/product/${item.slug}`} onClick={onClose} className="aspect-[4/3] overflow-hidden bg-[#fdf5ef]">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>
                <div className="p-3.5 flex flex-col flex-1 gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#d94e6f]">
                    {item.brand}
                  </span>
                  <Link to={`/product/${item.slug}`} onClick={onClose} className="font-display text-lg font-semibold leading-tight hover:text-[#d94e6f]">
                    {item.name}
                  </Link>
                  <div className="text-sm font-bold text-[#9c2b48] mt-auto pt-1">{formatLKR(item.price)}</div>
                  <div className="flex gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => addToCart(item, 1, null, true)}
                      className="btn btn-primary btn-sm flex-1"
                    >
                      <ShoppingBag size={13} /> Add
                    </button>
                    <Link to={`/product/${item.slug}`} onClick={onClose} className="btn btn-secondary btn-sm">
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function GiftFinderModal() {
  const { welcomeFinderOpen, setWelcomeFinderOpen } = useStore();
  if (!welcomeFinderOpen) return null;

  return (
    <div className="modal-backdrop" onClick={() => setWelcomeFinderOpen(false)}>
      <div className="modal-card p-6 sm:p-8 max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={() => setWelcomeFinderOpen(false)}
          aria-label="Close gift finder"
        >
          <X size={18} />
        </button>
        <GiftFinderContent onClose={() => setWelcomeFinderOpen(false)} />
      </div>
    </div>
  );
}
