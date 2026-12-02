import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Send, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { categories, notify } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      notify('Please enter a valid email address', 'rose');
      return;
    }
    setSubscribed(true);
    setEmail('');
    notify('Subscribed to Giftify Sri Lanka offers!', 'success');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="Giftify Home">
              <Logo />
            </Link>
            <p className="mt-3.5 text-sm text-[#59474b] max-w-xs">
              Sri Lanka’s premier destination for cosmetics, international &amp; local chocolates, customized bouquets, 3D personalized mugs &amp; frames, and thoughtful gifts.
            </p>
            <div className="flex flex-col gap-2 mt-4 text-sm text-[#59474b]">
              <span className="flex items-center gap-2"><MapPin size={15} color="#d94e6f" /> 48 Horton Place, Colombo 07, Sri Lanka</span>
              <span className="flex items-center gap-2"><Phone size={15} color="#d94e6f" /> +94 11 268 4410 / +94 77 912 3400</span>
              <span className="flex items-center gap-2"><Mail size={15} color="#d94e6f" /> hello@giftify.lk</span>
            </div>

            <div className="flex gap-2.5 mt-4">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  notify('Follow @giftify.lk on Instagram!', 'rose');
                }}
                aria-label="Instagram"
                className="icon-action-btn p-2.5"
              >
                <Instagram size={17} />
              </a>
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  notify('Follow Giftify Sri Lanka on Facebook!', 'rose');
                }}
                aria-label="Facebook"
                className="icon-action-btn p-2.5"
              >
                <Facebook size={17} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Customer Care &amp; Policies</h3>
            <ul className="footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/faq">Frequently Asked Questions</Link></li>
              <li><Link to="/delivery-info">Delivery Information</Link></li>
              <li><Link to="/returns">Return &amp; Refund Policy</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms &amp; Conditions</Link></li>
              <li><Link to="/admin" className="font-bold text-[#9c2b48]">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Shop Categories</h3>
            <ul className="footer-links">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/shop?category=${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
              <li><Link to="/gift-finder">Gift Recommendation Finder</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Join Giftify Offers</h3>
            <p className="text-sm text-[#59474b] mb-3.5">
              Unlock seasonal discounts, Valentine’s &amp; Avurudu edits, plus coupon <strong>GIFTIFY500</strong>.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                className="input"
                placeholder="you@example.lk"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Newsletter email"
              />
              <button type="submit" className="btn btn-primary px-4" aria-label="Subscribe">
                <Send size={16} />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-[#2e8b61] font-semibold">
                Subscribed! Enjoy LKR 500 off with code GIFTIFY500.
              </p>
            )}
            <div className="mt-4 p-3 rounded-xl bg-white/80 border border-[#f0dfd9] flex items-center gap-2.5 text-xs">
              <ShieldCheck size={18} color="#2e8b61" />
              <span>Cash on Delivery, LankaQR, Visa &amp; Mastercard accepted in LKR.</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Giftify Sri Lanka (Pvt) Ltd.</span>
          <span>All prices displayed in Sri Lankan Rupees (LKR)</span>
        </div>
      </div>
    </footer>
  );
}
