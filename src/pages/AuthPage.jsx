import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, UserCheck, UserPlus } from 'lucide-react';
import { SRI_LANKA_DISTRICTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, register, notify } = useStore();
  const [mode, setMode] = useState('login');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('+94 77 ');
  const [regAddress, setRegAddress] = useState('');
  const [regDistrict, setRegDistrict] = useState(SRI_LANKA_DISTRICTS[0].name);
  const [regPassword, setRegPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword.trim()) {
      notify('Please enter your email and password', 'rose');
      return;
    }
    login({ email: loginEmail.trim() });
    navigate('/account');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      notify('Please fill in your name, email, and password', 'rose');
      return;
    }
    register({
      name: regName.trim(),
      email: regEmail.trim(),
      phone: regPhone.trim(),
      address: regAddress.trim(),
      district: regDistrict,
    });
    navigate('/account');
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '540px' }}>
        <div className="card" style={{ padding: '36px 32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <span className="badge badge-rose">
              <Sparkles size={13} /> Giftify Member Club
            </span>
            <h1 style={{ fontSize: '2.2rem', marginTop: '10px' }}>
              {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </h1>
            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', marginTop: '4px' }}>
              Save favourite gifts, track islandwide deliveries, and checkout faster.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '8px',
              background: 'var(--bg-ivory)',
              padding: '6px',
              borderRadius: 'var(--radius-pill)',
              marginBottom: '24px',
            }}
          >
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`btn btn-sm ${mode === 'login' ? 'btn-primary' : 'btn-ghost'}`}
            >
              <UserCheck size={15} /> Login
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`btn btn-sm ${mode === 'register' ? 'btn-primary' : 'btn-ghost'}`}
            >
              <UserPlus size={15} /> Register
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label className="field-label" htmlFor="login-email">Email Address</label>
                <input
                  id="login-email"
                  type="email"
                  required
                  className="input"
                  placeholder="kavindi@example.lk"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  required
                  className="input"
                  placeholder="Enter your password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '6px' }}>
                Sign In to Giftify
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  login({
                    email: 'kavindi.perera@giftify.lk',
                    name: 'Kavindi Perera',
                    phone: '+94 77 482 1930',
                  });
                  navigate('/account');
                }}
              >
                Quick Demo Sign-In (Kavindi Perera)
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label className="field-label" htmlFor="reg-name">Full Name</label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  className="input"
                  placeholder="e.g., Ashan Wijesinghe"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="reg-email">Email Address</label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  className="input"
                  placeholder="ashan@example.lk"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="reg-phone">Mobile Number (+94)</label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  className="input"
                  placeholder="+94 77 123 4567"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="reg-address">Delivery Address</label>
                <input
                  id="reg-address"
                  type="text"
                  className="input"
                  placeholder="Street address in Sri Lanka"
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label" htmlFor="reg-district">District</label>
                <select
                  id="reg-district"
                  className="select"
                  value={regDistrict}
                  onChange={(e) => setRegDistrict(e.target.value)}
                >
                  {SRI_LANKA_DISTRICTS.map((d) => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="reg-password">Create Password</label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  className="input"
                  placeholder="Minimum 6 characters"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '6px' }}>
                Create Giftify Account
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

