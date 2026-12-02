import React, { useState } from 'react';
import { ChevronDown, Shield, FileText, Truck, RotateCcw, HelpCircle } from 'lucide-react';
import { SRI_LANKA_DISTRICTS, formatLKR } from '../data/catalog';

const FAQ_ITEMS = [
  {
    q: 'How does the 3D Customized Mug & Photo Frame preview work?',
    a: 'Visit our 3D Personalization Studio, upload any photo from your device, type your custom quote, and choose a colour and size. You can drag to rotate the 3D model 360° and inspect every angle before adding it to your cart.',
  },
  {
    q: 'Can I customize my own Chocolate Bouquet?',
    a: 'Yes! On the Bouquets page, you can select your bouquet style, box type, size (7, 14, or 24 chocolates), wrapping paper, chocolate brands (Ferrero Rocher, Lindt, Dairy Milk, Kandos, Kinder), decorations, and message card with live LKR pricing.',
  },
  {
    q: 'Do you deliver outside Colombo and offer Cash on Delivery?',
    a: 'We deliver islandwide across all 25 districts in Sri Lanka—including Kandy, Galle, Negombo, Kurunegala, and Jaffna. Cash on Delivery (LKR), Visa/Mastercard, LankaQR, and local bank transfers are all supported.',
  },
  {
    q: 'Are your cosmetics and chocolates authentic?',
    a: 'Yes, 100%. We source directly from official Sri Lankan brands like Spa Ceylon, Janet, and Kandos alongside authorized distributors for Ferrero Rocher, Lindt, L’Oréal Paris, Dior, Fossil, and Titan.',
  },
];

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow"><HelpCircle size={14} /> Help Centre</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>Frequently Asked Questions</h1>
        </div>
      </section>
      <section className="section-sm">
        <div className="container max-w-3xl space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <div key={item.q} className="card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold"
              >
                <span>{item.q}</span>
                <ChevronDown size={18} className={`transition-transform ${openIdx === idx ? 'rotate-180 text-[#d94e6f]' : ''}`} />
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-5 text-sm text-[#59474b] border-t border-[#f0dfd9] pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function DeliveryInfoPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow"><Truck size={14} /> Islandwide Sri Lanka</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>Delivery Information</h1>
          <p className="section-subtitle">
            Same-day dispatch across Colombo (orders before 2:00 PM) and temperature-safe courier delivery islandwide.
          </p>
        </div>
      </section>
      <section className="section-sm">
        <div className="container max-w-3xl">
          <div className="card p-6 overflow-x-auto">
            <h2 className="text-2xl font-display font-semibold mb-4">District Delivery Rates &amp; Timelines</h2>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#f0dfd9] text-xs uppercase text-[#8a7579]">
                  <th className="py-2 pr-4">District / Region</th>
                  <th className="py-2 pr-4">Estimated Arrival</th>
                  <th className="py-2 text-right">Delivery Fee</th>
                </tr>
              </thead>
              <tbody>
                {SRI_LANKA_DISTRICTS.map((d) => (
                  <tr key={d.name} className="border-b border-[#f0dfd9]/60">
                    <td className="py-3 pr-4 font-medium">{d.name}</td>
                    <td className="py-3 pr-4 text-[#59474b]">{d.eta}</td>
                    <td className="py-3 text-right font-bold text-[#9c2b48]">{formatLKR(d.fee)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ReturnPolicyPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow"><RotateCcw size={14} /> Buyer Protection</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>Return &amp; Refund Policy</h1>
        </div>
      </section>
      <section className="section-sm">
        <div className="container max-w-3xl card p-7 space-y-4 text-sm text-[#59474b]">
          <p><strong>Damaged or Incorrect Items:</strong> If a mug, photo frame, cosmetic item, or hamper arrives damaged, contact us within 24 hours with a photo at <strong>hello@giftify.lk</strong> or <strong>+94 77 912 3400</strong> for an immediate free replacement or full LKR refund.</p>
          <p><strong>Customized Products &amp; Perishables:</strong> Customized 3D mugs/frames, fresh flowers, and chocolate bouquets are crafted to order and cannot be returned for change of mind once dispatched, unless defective or damaged in transit.</p>
          <p><strong>Standard Unopened Gifts:</strong> Watches, handbags, jewellery, and unopened cosmetics may be exchanged within 7 days of delivery in original packaging.</p>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow"><Shield size={14} /> Your Data</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>Privacy Policy</h1>
        </div>
      </section>
      <section className="section-sm">
        <div className="container max-w-3xl card p-7 space-y-4 text-sm text-[#59474b]">
          <p>Giftify Sri Lanka (Pvt) Ltd respects your privacy. Customer names, Sri Lankan delivery addresses, +94 contact numbers, and uploaded customization photos are used solely to fulfill and deliver your gift orders.</p>
          <p>Uploaded photos for 3D mugs and photo frames are used strictly for printing your order and are never shared publicly or sold to third parties.</p>
          <p>For any privacy requests, email <strong>hello@giftify.lk</strong>.</p>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow"><FileText size={14} /> Store Guidelines</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>Terms &amp; Conditions</h1>
        </div>
      </section>
      <section className="section-sm">
        <div className="container max-w-3xl card p-7 space-y-4 text-sm text-[#59474b]">
          <p>All product prices on Giftify are displayed in Sri Lankan Rupees (LKR) and include standard gift presentation unless otherwise noted.</p>
          <p>Same-day Colombo deliveries require confirmed orders before 2:00 PM Sri Lanka Standard Time. Fresh floral and chocolate bouquet designs may include seasonal stem substitutions of equal or higher value.</p>
          <p>Cash on Delivery orders may be verified via a quick confirmation call or SMS prior to dispatch.</p>
        </div>
      </section>
    </div>
  );
}
