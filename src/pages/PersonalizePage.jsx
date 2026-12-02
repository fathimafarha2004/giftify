import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, Upload, ShoppingBag, Image as ImageIcon } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import ThreeDPreview from '../components/ThreeDPreview';

const MUG_COLORS = [
  { name: 'Cream White', hex: '#FFFBF7' },
  { name: 'Blush Pink', hex: '#FCE2E8' },
  { name: 'Peach Cream', hex: '#FFE2D4' },
  { name: 'Matte Black', hex: '#242022' },
];

const FRAME_COLORS = [
  { name: 'Teak Wood', hex: '#8B5A3C' },
  { name: 'Champagne Gold', hex: '#C99A6B' },
  { name: 'Blush Rose', hex: '#E59AA9' },
  { name: 'Ivory White', hex: '#F3ECE4' },
];

const DESIGNS = [
  { id: 'classic', label: 'Classic Clean', price: 0 },
  { id: 'heart-border', label: 'Heart Border', price: 250 },
  { id: 'gold-rim', label: 'Gold Trim Accent', price: 350 },
  { id: 'floral', label: 'Pastel Floral Tint', price: 300 },
];

const MUG_SIZES = [
  { label: '11oz Standard', price: 0 },
  { label: '15oz Large', price: 450 },
];

const FRAME_SIZES = [
  { label: '5×7 Inches', price: 0 },
  { label: '8×10 Inches', price: 750 },
];

export default function PersonalizePage() {
  const [searchParams] = useSearchParams();
  const { products, addToCart, notify } = useStore();

  const initialType = searchParams.get('type') === 'frame' ? 'frame' : 'mug';
  const [productType, setProductType] = useState(initialType);
  const [uploadedImage, setUploadedImage] = useState('/images/hero-gift.jpg');
  const [quote, setQuote] = useState('You Make Every Moment Special');
  const [color, setColor] = useState(initialType === 'mug' ? MUG_COLORS[1] : FRAME_COLORS[0]);
  const [design, setDesign] = useState(DESIGNS[0]);
  const [size, setSize] = useState(initialType === 'mug' ? MUG_SIZES[0] : FRAME_SIZES[0]);
  const [extraNotes, setExtraNotes] = useState('');

  useEffect(() => {
    setColor(productType === 'mug' ? MUG_COLORS[1] : FRAME_COLORS[0]);
    setSize(productType === 'mug' ? MUG_SIZES[0] : FRAME_SIZES[0]);
  }, [productType]);

  const baseProduct =
    products.find((p) => p.customType === productType) ||
    products.find((p) => p.personalizable) ||
    products[0];

  const totalPrice = (baseProduct?.price || 1950) + design.price + size.price;

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedImage(String(reader.result));
      notify('Photo uploaded onto 3D preview!', 'success');
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    addToCart(
      { ...baseProduct, price: totalPrice },
      1,
      {
        customType: productType,
        color: color.name,
        design: design.label,
        size: size.label,
        quote: quote.trim(),
        notes: extraNotes.trim(),
        uploadedImage,
      },
      true
    );
  };

  const activeColors = productType === 'mug' ? MUG_COLORS : FRAME_COLORS;
  const activeSizes = productType === 'mug' ? MUG_SIZES : FRAME_SIZES;

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            <Sparkles size={14} /> Three.js Interactive 3D Customizer
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)' }}>
            Customized Mugs &amp; Photo Frames (3D Preview)
          </h1>
          <p className="section-subtitle">
            Upload your photo, write a personal quote, pick colours and sizes, and rotate your customized gift in 3D before ordering.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container builder-layout">
          {/* Left: Customization Controls */}
          <div className="flex flex-col gap-5">
            <div className="card p-6">
              <h2 className="text-2xl font-display font-semibold mb-3">1. Select Personalized Product</h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setProductType('mug')}
                  className={`p-4 rounded-xl border text-left transition ${
                    productType === 'mug' ? 'border-[#d94e6f] bg-[#fff2f5] ring-2 ring-[#d94e6f]/20' : 'border-[#f0dfd9] bg-white'
                  }`}
                >
                  <div className="font-bold text-sm">Customized Ceramic Mug</div>
                  <div className="text-xs text-[#8a7579] mt-0.5">360° photo wrap + quote</div>
                  <div className="text-xs font-bold text-[#9c2b48] mt-1.5">From {formatLKR(1950)}</div>
                </button>
                <button
                  type="button"
                  onClick={() => setProductType('frame')}
                  className={`p-4 rounded-xl border text-left transition ${
                    productType === 'frame' ? 'border-[#d94e6f] bg-[#fff2f5] ring-2 ring-[#d94e6f]/20' : 'border-[#f0dfd9] bg-white'
                  }`}
                >
                  <div className="font-bold text-sm">Customized Photo Frame</div>
                  <div className="text-xs text-[#8a7579] mt-0.5">Beveled frame + engraved plaque</div>
                  <div className="text-xs font-bold text-[#9c2b48] mt-1.5">From {formatLKR(3400)}</div>
                </button>
              </div>
            </div>

            <div className="card p-6 space-y-5">
              <h2 className="text-2xl font-display font-semibold">2. Upload Photo &amp; Personalize</h2>

              <div>
                <label className="field-label" htmlFor="photo-upload">Upload Your Photo</label>
                <div className="flex flex-wrap items-center gap-3">
                  <label
                    htmlFor="photo-upload"
                    className="btn btn-secondary btn-sm cursor-pointer"
                  >
                    <Upload size={15} /> Choose Image File
                  </label>
                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => setUploadedImage('/images/occ-anniversary.jpg')}
                    className="btn btn-ghost btn-sm text-xs"
                  >
                    <ImageIcon size={14} /> Use Sample Photo
                  </button>
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="custom-quote">Personalized Quote or Message</label>
                <input
                  id="custom-quote"
                  type="text"
                  maxLength={50}
                  className="input"
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder="e.g., Happy Birthday Amma!"
                />
              </div>

              <div>
                <span className="field-label">Select Colour</span>
                <div className="flex flex-wrap gap-2.5">
                  {activeColors.map((c) => {
                    const active = color.name === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setColor(c)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border ${
                          active ? 'border-[#d94e6f] bg-[#fff2f5]' : 'border-[#f0dfd9] bg-white'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full border border-black/15" style={{ background: c.hex }} />
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="field-label">Select Design Style</span>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {DESIGNS.map((d) => {
                    const active = design.id === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setDesign(d)}
                        className={`p-3 rounded-xl border text-left flex justify-between items-center text-xs font-semibold ${
                          active ? 'border-[#d94e6f] bg-[#fff2f5]' : 'border-[#f0dfd9] bg-white'
                        }`}
                      >
                        <span>{d.label}</span>
                        <strong className="text-[#9c2b48]">
                          {d.price === 0 ? 'Free' : `+ ${formatLKR(d.price)}`}
                        </strong>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="field-label">Select Size</span>
                <div className="flex flex-wrap gap-2.5">
                  {activeSizes.map((s) => {
                    const active = size.label === s.label;
                    return (
                      <button
                        key={s.label}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold border ${
                          active ? 'border-[#d94e6f] bg-[#d94e6f] text-white' : 'border-[#f0dfd9] bg-white'
                        }`}
                      >
                        {s.label} {s.price > 0 ? `(+ ${formatLKR(s.price)})` : ''}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="extra-notes">Additional Customization Details (Optional)</label>
                <textarea
                  id="extra-notes"
                  rows={2}
                  className="textarea"
                  value={extraNotes}
                  onChange={(e) => setExtraNotes(e.target.value)}
                  placeholder="Gift wrap colour, font preference, or special instructions..."
                />
              </div>
            </div>
          </div>

          {/* Right: 3D Preview & Price */}
          <aside className="card p-6 sticky top-32">
            <span className="badge badge-rose mb-2">Live Three.js 3D Preview</span>
            <h2 className="text-2xl font-display font-semibold mb-3">
              {productType === 'mug' ? '3D Customized Ceramic Mug' : '3D Keepsake Photo Frame'}
            </h2>

            <ThreeDPreview
              type={productType}
              colorHex={color.hex}
              design={design.id}
              quote={quote}
              uploadedImage={uploadedImage}
            />

            <div className="mt-5 space-y-2 text-sm text-[#59474b]">
              <div className="flex justify-between">
                <span>Base Product ({productType === 'mug' ? 'Mug' : 'Frame'})</span>
                <span>{formatLKR(baseProduct?.price || 1950)}</span>
              </div>
              <div className="flex justify-between">
                <span>Design ({design.label})</span>
                <span>{design.price === 0 ? 'Free' : `+ ${formatLKR(design.price)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Size ({size.label})</span>
                <span>{size.price === 0 ? 'Standard' : `+ ${formatLKR(size.price)}`}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#f0dfd9] text-lg font-bold text-[#9c2b48]">
                <span>Total Price</span>
                <span>{formatLKR(totalPrice)}</span>
              </div>
            </div>

            <button type="button" onClick={handleAdd} className="btn btn-primary btn-lg w-full mt-4">
              <ShoppingBag size={18} /> Add Customized {productType === 'mug' ? 'Mug' : 'Frame'} to Cart
            </button>
          </aside>
        </div>
      </section>
    </div>
  );
}
