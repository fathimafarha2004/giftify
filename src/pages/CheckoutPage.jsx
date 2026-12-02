import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, Banknote, CheckCircle2 } from 'lucide-react';
import { SRI_LANKA_DISTRICTS, formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, cartSubtotal, user, placeOrder, notify } = useStore();

  const [senderName, setSenderName] = useState(user?.name || '');
  const [senderEmail, setSenderEmail] = useState(user?.email || '');
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState(user?.phone || '+94 77 ');
  const [streetAddress, setStreetAddress] = useState(user?.address || '');
  const [city, setCity] = useState('Colombo 05');
  const [district, setDistrict] = useState(SRI_LANKA_DISTRICTS[0].name);
  const [deliveryDate, setDeliveryDate] = useState('2026-11-28');
  const [timeSlot, setTimeSlot] = useState('Morning (9:00 AM – 1:00 PM)');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery (LKR)');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');

  const selectedDistrict =
    SRI_LANKA_DISTRICTS.find((d) => d.name === district) || SRI_LANKA_DISTRICTS[0];
  const deliveryFee = selectedDistrict.fee;
  const grandTotal = cartSubtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: '48px 24px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>No items in your cart yet</h1>
            <p style={{ color: 'var(--text-body)', marginBottom: '20px' }}>
              Add a gift or custom box before heading to checkout.
            </p>
            <Link to="/shop" className="btn btn-primary">Browse Gifts</Link>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!senderName.trim() || !recipientName.trim() || !streetAddress.trim() || recipientPhone.trim().length < 9) {
      notify('Please complete recipient name, Sri Lankan address, and +94 phone number', 'rose');
      return;
    }

    const order = placeOrder({
      paymentMethod,
      total: grandTotal,
      deliveryFee,
      recipient: recipientName.trim(),
      sender: senderName.trim(),
      email: senderEmail.trim() || 'guest@giftify.lk',
      address: `${streetAddress.trim()}, ${city.trim()}, ${district}`,
      phone: recipientPhone.trim(),
      deliveryDate,
      timeSlot,
      deliveryEta: selectedDistrict.eta,
      notes: deliveryInstructions.trim(),
      items: cart.map((item) => ({
        name: item.name,
        qty: item.qty,
        price: item.price,
        customSummary: item.type === 'custom-box' && item.customBox
          ? `For ${item.customBox.recipientName} • ${item.customBox.items.length} items`
          : item.personalization
            ? `Personalized: ${item.personalization.engravingText}`
            : undefined,
      })),
    });

    navigate(`/order-confirmation/${order.id}`);
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">Islandwide Sri Lankan Delivery</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>Checkout</h1>
          <p className="section-subtitle">
            Delivering with care across all 25 districts in Sri Lanka. Pay via Cash on Delivery, Visa/Mastercard, or LankaQR.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <form onSubmit={handleSubmit} className="checkout-layout">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Sender Info */}
              <div className="card" style={{ padding: '24px' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>1. Your Contact Details (Sender)</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  <div>
                    <label className="field-label" htmlFor="chk-sender">Your Full Name *</label>
                    <input
                      id="chk-sender"
                      type="text"
                      required
                      className="input"
                      placeholder="e.g., Dilshan Perera"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="chk-email">Email for Receipt *</label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      className="input"
                      placeholder="dilshan@example.lk"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Sri Lankan Delivery Address */}
              <div className="card" style={{ padding: '24px' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>2. Sri Lankan Delivery Details</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                  <div>
                    <label className="field-label" htmlFor="chk-recipient">Recipient Full Name *</label>
                    <input
                      id="chk-recipient"
                      type="text"
                      required
                      className="input"
                      placeholder="e.g., Kavindi Fernando"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="chk-phone">Sri Lankan Mobile (+94) *</label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      className="input"
                      placeholder="+94 77 458 9210"
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ marginTop: '14px' }}>
                  <label className="field-label" htmlFor="chk-address">Street Address / House or Apartment No. *</label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    className="input"
                    placeholder="e.g., 42/3 Ward Place, near Town Hall"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginTop: '14px' }}>
                  <div>
                    <label className="field-label" htmlFor="chk-city">Town / Suburb *</label>
                    <input
                      id="chk-city"
                      type="text"
                      required
                      className="input"
                      placeholder="e.g., Nugegoda / Kandy / Galle"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="chk-district">District / Delivery Zone *</label>
                    <select
                      id="chk-district"
                      className="select"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                    >
                      {SRI_LANKA_DISTRICTS.map((d) => (
                        <option key={d.name} value={d.name}>
                          {d.name} ({formatLKR(d.fee)})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginTop: '14px' }}>
                  <div>
                    <label className="field-label" htmlFor="chk-date">Preferred Delivery Date</label>
                    <input
                      id="chk-date"
                      type="date"
                      className="input"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="chk-slot">Preferred Time Slot</label>
                    <select
                      id="chk-slot"
                      className="select"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                    >
                      <option>Morning (9:00 AM – 1:00 PM)</option>
                      <option>Afternoon (1:00 PM – 5:00 PM)</option>
                      <option>Evening Surprise (5:00 PM – 8:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginTop: '14px' }}>
                  <label className="field-label" htmlFor="chk-notes">Landmark or Rider Instructions (Optional)</label>
                  <textarea
                    id="chk-notes"
                    rows={2}
                    className="textarea"
                    placeholder="e.g., Call recipient 15 minutes before arriving at the gate"
                    value={deliveryInstructions}
                    onChange={(e) => setDeliveryInstructions(e.target.value)}
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="card" style={{ padding: '24px' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>3. Payment Method (LKR)</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                  {[
                    {
                      label: 'Cash on Delivery (LKR)',
                      sub: 'Pay in cash when your gift arrives',
                      icon: Banknote,
                    },
                    {
                      label: 'Visa / Mastercard / LankaQR',
                      sub: 'Instant local & international cards',
                      icon: CreditCard,
                    },
                    {
                      label: 'Online Bank Transfer (Sri Lanka)',
                      sub: 'Sampath, Commercial, HNB & FriMi',
                      icon: ShieldCheck,
                    },
                  ].map((pm) => {
                    const Icon = pm.icon;
                    const active = paymentMethod === pm.label;
                    return (
                      <button
                        key={pm.label}
                        type="button"
                        onClick={() => setPaymentMethod(pm.label)}
                        style={{
                          textAlign: 'left',
                          padding: '16px',
                          borderRadius: 'var(--radius-md)',
                          border: active ? '2px solid var(--rose-primary)' : '1.5px solid var(--border-soft)',
                          background: active ? 'var(--bg-blush-soft)' : 'var(--bg-white)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                        }}
                      >
                        <Icon size={20} color="#d94e6f" />
                        <strong style={{ fontSize: '0.9rem' }}>{pm.label}</strong>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{pm.sub}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="card" style={{ padding: '24px', position: 'sticky', top: '128px' }}>
              <h2 style={{ fontSize: '1.55rem', marginBottom: '16px' }}>Your Gift Order</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
                {cart.map((item) => (
                  <div
                    key={item.uid}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      alignItems: 'center',
                      paddingBottom: '10px',
                      borderBottom: '1px solid var(--border-soft)',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: '52px', height: '52px', borderRadius: '10px', objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1, fontSize: '0.85rem' }}>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ color: 'var(--text-muted)' }}>Qty: {item.qty}</div>
                    </div>
                    <strong style={{ fontSize: '0.88rem' }}>{formatLKR(item.price * item.qty)}</strong>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal</span>
                  <span>{formatLKR(cartSubtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Delivery ({selectedDistrict.eta})</span>
                  <span>{formatLKR(deliveryFee)}</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: '12px',
                    borderTop: '1.5px solid var(--border-blush)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: 'var(--rose-deep)',
                  }}
                >
                  <span>Total Payable</span>
                  <span>{formatLKR(grandTotal)}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '20px' }}>
                <CheckCircle2 size={18} /> Place Gift Order
              </button>

              <div
                style={{
                  marginTop: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                }}
              >
                <Truck size={16} color="#d94e6f" />
                <span>Estimated arrival: {selectedDistrict.eta}</span>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}

