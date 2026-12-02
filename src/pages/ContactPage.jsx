import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { notify, addMessage } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+94 ');
  const [topic, setTopic] = useState('Custom Gift Box Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      notify('Please fill in your name, email, and message', 'rose');
      return;
    }
    addMessage({
      customerName: name.trim(),
      email: email.trim(),
      subject: topic,
      text: `${message.trim()}${phone.trim() ? ` (Phone: ${phone.trim()})` : ''}`,
    });
    setSent(true);
    notify('Message sent! Our Colombo team will reply shortly.', 'success');
    setName('');
    setEmail('');
    setPhone('+94 ');
    setMessage('');
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">We’re Here to Help</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)' }}>Contact Giftify</h1>
          <p className="section-subtitle">
            Need help planning a wedding favour order, same-day Colombo surprise, or corporate Avurudu hampers? Talk to our friendly gifting team.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container checkout-layout">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card" style={{ padding: '26px' }}>
              <h2 style={{ fontSize: '1.65rem', marginBottom: '18px' }}>Send Us a Note</h2>
              {sent && (
                <div
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'var(--success-bg)',
                    color: 'var(--success)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '16px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={18} /> Thank you! We’ve received your message and will respond within 2 working hours.
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <div>
                    <label className="field-label" htmlFor="cnt-name">Your Name *</label>
                    <input
                      id="cnt-name"
                      required
                      className="input"
                      placeholder="e.g., Tharushi De Silva"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="cnt-email">Email Address *</label>
                    <input
                      id="cnt-email"
                      type="email"
                      required
                      className="input"
                      placeholder="tharushi@example.lk"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                  <div>
                    <label className="field-label" htmlFor="cnt-phone">Phone / WhatsApp (+94)</label>
                    <input
                      id="cnt-phone"
                      className="input"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="cnt-topic">Topic</label>
                    <select
                      id="cnt-topic"
                      className="select"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                    >
                      <option>Custom Gift Box Inquiry</option>
                      <option>Same-Day Colombo Delivery</option>
                      <option>Corporate &amp; Festive Hampers</option>
                      <option>Order Status / Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="field-label" htmlFor="cnt-msg">How can we help? *</label>
                  <textarea
                    id="cnt-msg"
                    rows={4}
                    required
                    className="textarea"
                    placeholder="Tell us about the occasion, delivery town, or custom request..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ alignSelf: 'flex-start' }}>
                  <Send size={16} /> Send Message
                </button>
              </form>
            </div>
          </div>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div className="card" style={{ padding: '24px', background: 'var(--bg-blush-soft)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={{ fontSize: '1.55rem' }}>Colombo Flagship Studio</h2>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                <MapPin size={18} color="#d94e6f" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <strong>Giftify Flagship Boutique</strong>
                  <div style={{ color: 'var(--text-body)' }}>48 Horton Place, Cinnamon Gardens, Colombo 07, Sri Lanka</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                <Phone size={18} color="#d94e6f" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <strong>Phone &amp; WhatsApp</strong>
                  <div style={{ color: 'var(--text-body)' }}>+94 11 268 4410 • +94 77 912 3400</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                <Mail size={18} color="#d94e6f" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <strong>Email</strong>
                  <div style={{ color: 'var(--text-body)' }}>hello@giftify.lk</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', fontSize: '0.9rem' }}>
                <Clock size={18} color="#d94e6f" style={{ flexShrink: 0, marginTop: '3px' }} />
                <div>
                  <strong>Studio Hours</strong>
                  <div style={{ color: 'var(--text-body)' }}>Monday – Sunday: 9:00 AM – 7:30 PM</div>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: '22px' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '10px' }}>Quick Answers</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.86rem', color: 'var(--text-body)' }}>
                <div>
                  <strong>Do you offer Cash on Delivery?</strong>
                  <p>Yes! Cash on Delivery is available across Colombo, Kandy, Galle, Gampaha, and major Sri Lankan towns.</p>
                </div>
                <div>
                  <strong>How fast is same-day delivery?</strong>
                  <p>Orders placed before 2:00 PM in Colombo &amp; suburbs are dispatched the very same day.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

