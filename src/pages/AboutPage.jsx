import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Sparkles, Leaf, Truck, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">Our Story</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)' }}>
            Thoughtful Sri Lankan Gifting, Made Personal
          </h1>
          <p className="section-subtitle">
            Born in Colombo with a love for warm hospitality, Giftify connects thoughtful gift givers with Sri Lanka’s finest florists, chocolatiers, and artisan studios.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '36px', alignItems: 'center' }}>
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
            <img src="/images/hero-gift.jpg" alt="Giftify curated gift box and fresh blooms" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="badge badge-rose" style={{ alignSelf: 'flex-start' }}>Crafted in Sri Lanka</span>
            <h2 style={{ fontSize: '2.2rem' }}>Every Ribbon Holds a Story</h2>
            <p style={{ color: 'var(--text-body)' }}>
              We started Giftify because sending a gift in Sri Lanka often meant settling for generic baskets or complicated overseas ordering. We wanted a space that feels gentle, personal, and joyful—where you can handpick single-estate Ceylon tea from Nuwara Eliya, handmade candles from Kandy, and fresh highland roses in minutes.
            </p>
            <p style={{ color: 'var(--text-body)' }}>
              Whether you’re surprising your best friend in Mount Lavinia, celebrating Avurudu with family in Galle, or ordering from overseas for your parents in Colombo, our studio wraps every box by hand and includes your personal greeting card.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '6px' }}>
              <Link to="/build-box" className="btn btn-primary">
                Build a Custom Gift Box <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Visit Our Colombo Studio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-ivory)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">What Guides Us</div>
              <h2 className="section-title">Our Gifting Values</h2>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '20px' }}>
            {[
              {
                icon: HeartHandshake,
                title: 'Supporting Local Makers',
                text: 'Over 75% of our hampers, ceramics, and botanicals are sourced directly from Sri Lankan small businesses and women-led craft studios.',
              },
              {
                icon: Sparkles,
                title: 'Zero Generic Filler',
                text: 'Every item in our catalogue is tasted, tested, and packaged to look as delightful in person as it does online.',
              },
              {
                icon: Leaf,
                title: 'Reusable Keepsake Boxes',
                text: 'Our rigid blush and ivory boxes and cane hampers are built to be kept on dressing tables and reused for years.',
              },
              {
                icon: Truck,
                title: 'Islandwide Care',
                text: 'Insulated floral transport in Colombo and padded courier dispatch across all 25 districts with Cash on Delivery.',
              },
            ].map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="benefit-card">
                  <div className="benefit-icon"><Icon size={22} /></div>
                  <h3 style={{ fontSize: '1.3rem' }}>{val.title}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-body)' }}>{val.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

