import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, Heart, LogOut, Save, Sparkles } from 'lucide-react';
import { SRI_LANKA_DISTRICTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function AccountPage() {
  const navigate = useNavigate();
  const { user, orders, wishlist, updateProfile, logout } = useStore();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '+94 77 ');
  const [address, setAddress] = useState(user?.address || '');
  const [district, setDistrict] = useState(user?.district || SRI_LANKA_DISTRICTS[0].name);

  if (!user) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: '520px', textAlign: 'center' }}>
          <div className="card" style={{ padding: '44px 28px' }}>
            <User size={40} color="#d94e6f" style={{ margin: '0 auto 12px' }} />
            <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Sign In to View Your Account</h1>
            <p style={{ color: 'var(--text-body)', marginBottom: '20px' }}>
              Manage your saved Sri Lankan delivery addresses, orders, and gift preferences.
            </p>
            <Link to="/login" className="btn btn-primary">Login / Register</Link>
          </div>
        </div>
      </section>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, phone, address, district });
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="section-eyebrow">Giftify Member</div>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.9rem)' }}>Hello, {user.name}</h1>
            <p className="section-subtitle">{user.email} • Member since {user.memberSince}</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              logout();
              navigate('/');
            }}
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </section>

      <section className="section-sm">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'start' }}>
          {/* Quick Summary Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <Link to="/orders" className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div className="benefit-icon"><Package size={20} /></div>
                <div>
                  <strong style={{ fontSize: '1.05rem' }}>My Orders</strong>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{orders.length} orders placed</div>
                </div>
              </div>
              <span className="btn btn-ghost btn-sm">View →</span>
            </Link>

            <Link to="/wishlist" className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div className="benefit-icon"><Heart size={20} /></div>
                <div>
                  <strong style={{ fontSize: '1.05rem' }}>Saved Wishlist</strong>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{wishlist.length} saved gifts</div>
                </div>
              </div>
              <span className="btn btn-ghost btn-sm">View →</span>
            </Link>

            <Link to="/build-box" className="card" style={{ padding: '20px', background: 'var(--bg-blush-soft)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div className="benefit-icon"><Sparkles size={20} /></div>
                <div>
                  <strong style={{ fontSize: '1.05rem' }}>Gift Box Builder</strong>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>Design a custom gift box</div>
                </div>
              </div>
              <span className="btn btn-primary btn-sm">Start</span>
            </Link>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSave} className="card" style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '4px' }}>Saved Profile &amp; Sri Lankan Address</h2>
            <div>
              <label className="field-label" htmlFor="acc-name">Full Name</label>
              <input id="acc-name" className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className="field-label" htmlFor="acc-phone">Phone (+94)</label>
              <input id="acc-phone" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
              <label className="field-label" htmlFor="acc-address">Default Delivery Address</label>
              <input id="acc-address" className="input" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div>
              <label className="field-label" htmlFor="acc-district">District</label>
              <select id="acc-district" className="select" value={district} onChange={(e) => setDistrict(e.target.value)}>
                {SRI_LANKA_DISTRICTS.map((d) => (
                  <option key={d.name} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '6px' }}>
              <Save size={16} /> Save Profile Changes
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

