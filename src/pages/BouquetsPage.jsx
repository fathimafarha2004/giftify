import React, { useState } from 'react';
import { Sparkles, Check, ShoppingBag, Gift } from 'lucide-react';
import {
  BOUQUET_TYPES,
  BOUQUET_BOX_TYPES,
  BOUQUET_SIZES,
  BOUQUET_WRAPS,
  BOUQUET_CHOCOLATES,
  BOUQUET_DECORATIONS,
  formatLKR,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function BouquetsPage() {
  const { products, addCustomBouquetToCart, notify } = useStore();
  const readyBouquets = products.filter((p) => p.category === 'chocolate-bouquets');

  const [bouquetType, setBouquetType] = useState(BOUQUET_TYPES[0]);
  const [boxType, setBoxType] = useState(BOUQUET_BOX_TYPES[0]);
  const [size, setSize] = useState(BOUQUET_SIZES[1]);
  const [wrap, setWrap] = useState(BOUQUET_WRAPS[0]);
  const [selectedChocs, setSelectedChocs] = useState([BOUQUET_CHOCOLATES[0], BOUQUET_CHOCOLATES[1]]);
  const [selectedDecos, setSelectedDecos] = useState([BOUQUET_DECORATIONS[0], BOUQUET_DECORATIONS[2]]);
  const [message, setMessage] = useState('Wishing you a day as sweet and wonderful as you are!');

  const toggleChocolate = (choc) => {
    setSelectedChocs((prev) => {
      const exists = prev.some((c) => c.id === choc.id);
      if (exists) {
        if (prev.length === 1) {
          notify('Please keep at least 1 chocolate selection', 'rose');
          return prev;
        }
        return prev.filter((c) => c.id !== choc.id);
      }
      return [...prev, choc];
    });
  };

  const toggleDeco = (deco) => {
    setSelectedDecos((prev) =>
      prev.some((d) => d.id === deco.id) ? prev.filter((d) => d.id !== deco.id) : [...prev, deco]
    );
  };

  const chocsPrice = selectedChocs.reduce((sum, c) => sum + c.price, 0);
  const decosPrice = selectedDecos.reduce((sum, d) => sum + d.price, 0);
  const totalPrice = bouquetType.basePrice + boxType.price + size.price + wrap.price + chocsPrice + decosPrice;

  const handleAddBouquet = () => {
    addCustomBouquetToCart({
      bouquetType,
      boxType,
      size,
      wrap,
      chocolates: selectedChocs,
      decorations: selectedDecos,
      message: message.trim(),
      totalPrice,
    });
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow"><Sparkles size={14} /> Handcrafted in Colombo</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)' }}>
            Chocolate Bouquets &amp; Custom Bouquet Studio
          </h1>
          <p className="section-subtitle">
            Shop our ready-made chocolate bouquets or design your own below with your choice of box, wrapping, chocolates, decorations &amp; note.
          </p>
        </div>
      </section>

      {/* Ready-made Bouquets */}
      <section className="section-sm">
        <div className="container">
          <h2 className="text-3xl font-display font-semibold mb-5">Signature Chocolate Bouquets</h2>
          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
            {readyBouquets.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Chocolate Bouquet Customizer */}
      <section className="section" style={{ background: 'var(--bg-ivory)' }}>
        <div className="container">
          <div className="mb-8">
            <span className="badge badge-rose mb-2">Interactive Bouquet Customizer</span>
            <h2 className="section-title">Customize Your Own Chocolate Bouquet</h2>
            <p className="section-subtitle">
              Watch your total price update live as you select each layer of your custom bouquet.
            </p>
          </div>

          <div className="builder-layout">
            <div className="flex flex-col gap-6">
              {/* 1. Bouquet Type */}
              <div className="card p-6">
                <h3 className="text-2xl font-display font-semibold mb-3">1. Select Bouquet Type</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {BOUQUET_TYPES.map((t) => {
                    const active = bouquetType.id === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setBouquetType(t)}
                        className={`text-left p-4 rounded-xl border transition ${
                          active ? 'border-[#d94e6f] bg-[#fff2f5] ring-2 ring-[#d94e6f]/20' : 'border-[#f0dfd9] bg-white'
                        }`}
                      >
                        <div className="flex justify-between items-center font-bold text-sm">
                          <span>{t.name}</span>
                          {active && <Check size={16} color="#d94e6f" />}
                        </div>
                        <div className="text-xs text-[#8a7579] mt-1">{t.desc}</div>
                        <div className="text-xs font-bold text-[#9c2b48] mt-2">{formatLKR(t.basePrice)} base</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Box Type & Bouquet Size */}
              <div className="card p-6 space-y-5">
                <div>
                  <h3 className="text-2xl font-display font-semibold mb-3">2. Box / Base Style</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {BOUQUET_BOX_TYPES.map((b) => {
                      const active = boxType.id === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBoxType(b)}
                          className={`text-left p-3.5 rounded-xl border flex justify-between items-center ${
                            active ? 'border-[#d94e6f] bg-[#fff2f5]' : 'border-[#f0dfd9] bg-white'
                          }`}
                        >
                          <span className="font-semibold text-sm">{b.name}</span>
                          <strong className="text-xs text-[#9c2b48]">
                            {b.price === 0 ? 'Included' : `+ ${formatLKR(b.price)}`}
                          </strong>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-display font-semibold mb-3">3. Bouquet Size</h3>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {BOUQUET_SIZES.map((s) => {
                      const active = size.id === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSize(s)}
                          className={`text-left p-3.5 rounded-xl border ${
                            active ? 'border-[#d94e6f] bg-[#fff2f5]' : 'border-[#f0dfd9] bg-white'
                          }`}
                        >
                          <div className="font-bold text-sm">{s.name}</div>
                          <div className="text-xs font-bold text-[#9c2b48] mt-1">
                            {s.price === 0 ? 'Standard' : `+ ${formatLKR(s.price)}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-display font-semibold mb-3">4. Wrapping Paper</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {BOUQUET_WRAPS.map((w) => {
                      const active = wrap.id === w.id;
                      return (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => setWrap(w)}
                          className={`text-left p-3.5 rounded-xl border flex items-center justify-between gap-2 ${
                            active ? 'border-[#d94e6f] bg-[#fff2f5]' : 'border-[#f0dfd9] bg-white'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 text-sm font-semibold">
                            <span className="w-5 h-5 rounded-full border border-black/10" style={{ background: w.color }} />
                            {w.name}
                          </span>
                          <strong className="text-xs text-[#9c2b48]">+ {formatLKR(w.price)}</strong>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 5. Chocolates & Decorations */}
              <div className="card p-6 space-y-5">
                <div>
                  <h3 className="text-2xl font-display font-semibold mb-3">5. Chocolate Selection (Pick 1 or More)</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {BOUQUET_CHOCOLATES.map((choc) => {
                      const active = selectedChocs.some((c) => c.id === choc.id);
                      return (
                        <button
                          key={choc.id}
                          type="button"
                          onClick={() => toggleChocolate(choc)}
                          className={`text-left p-3.5 rounded-xl border flex justify-between items-center ${
                            active ? 'border-[#d94e6f] bg-[#fff2f5]' : 'border-[#f0dfd9] bg-white'
                          }`}
                        >
                          <div>
                            <div className="font-semibold text-sm">{choc.name}</div>
                            <div className="text-[11px] text-[#8a7579]">{choc.origin}</div>
                          </div>
                          <strong className="text-xs text-[#9c2b48]">+ {formatLKR(choc.price)}</strong>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-display font-semibold mb-3">6. Additional Decorations</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {BOUQUET_DECORATIONS.map((deco) => {
                      const active = selectedDecos.some((d) => d.id === deco.id);
                      return (
                        <button
                          key={deco.id}
                          type="button"
                          onClick={() => toggleDeco(deco)}
                          className={`text-left p-3.5 rounded-xl border flex justify-between items-center ${
                            active ? 'border-[#d94e6f] bg-[#fff2f5]' : 'border-[#f0dfd9] bg-white'
                          }`}
                        >
                          <span className="font-semibold text-sm">{deco.name}</span>
                          <strong className="text-xs text-[#9c2b48]">+ {formatLKR(deco.price)}</strong>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="field-label" htmlFor="bouquet-msg">7. Personalized Message Card</label>
                  <textarea
                    id="bouquet-msg"
                    rows={3}
                    maxLength={220}
                    className="textarea"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your personalized message..."
                  />
                </div>
              </div>
            </div>

            {/* Live Price Summary */}
            <aside className="card p-6 sticky top-32">
              <div className="flex items-center gap-2 mb-4">
                <Gift size={20} color="#d94e6f" />
                <h3 className="text-2xl font-display font-semibold">Bouquet Price Summary</h3>
              </div>

              <div
                className="rounded-2xl p-4 mb-4 border"
                style={{ backgroundColor: wrap.color + '30', borderColor: wrap.color }}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#9c2b48]">Live Bouquet Spec</div>
                <div className="font-display text-xl font-bold mt-1">{bouquetType.name}</div>
                <p className="text-xs text-[#59474b] mt-1">
                  {size.name} • {boxType.name} • {wrap.name}
                </p>
                {message.trim() && (
                  <div className="mt-3 p-2.5 rounded-xl bg-white/90 text-xs italic text-[#2c2023]">
                    &ldquo;{message}&rdquo;
                  </div>
                )}
              </div>

              <div className="space-y-2 text-sm text-[#59474b] mb-5">
                <div className="flex justify-between">
                  <span>{bouquetType.name}</span>
                  <span>{formatLKR(bouquetType.basePrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{boxType.name}</span>
                  <span>{boxType.price === 0 ? 'Free' : formatLKR(boxType.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{size.name}</span>
                  <span>{size.price === 0 ? 'Included' : formatLKR(size.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{wrap.name}</span>
                  <span>{formatLKR(wrap.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Chocolates ({selectedChocs.length} selected)</span>
                  <span>{formatLKR(chocsPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Decorations ({selectedDecos.length} selected)</span>
                  <span>{formatLKR(decosPrice)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#f0dfd9] text-lg font-bold text-[#9c2b48]">
                  <span>Total Price</span>
                  <span>{formatLKR(totalPrice)}</span>
                </div>
              </div>

              <button type="button" onClick={handleAddBouquet} className="btn btn-primary btn-lg w-full">
                <ShoppingBag size={18} /> Add Custom Bouquet to Cart
              </button>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
