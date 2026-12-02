import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, MapPin, Phone, Calendar, ArrowRight } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { orders } = useStore();
  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Order Not Found</h1>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '16px' }}>Back to Shop</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '780px' }}>
        <div className="card" style={{ padding: '40px 32px', textAlign: 'center', background: 'linear-gradient(180deg, #fff5f7 0%, #ffffff 42%)' }}>
          <div
            style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: 'var(--success-bg)',
              color: 'var(--success)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 18px',
            }}
          >
            <CheckCircle2 size={38} />
          </div>

          <span className="badge badge-success">Order Confirmed</span>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', marginTop: '12px' }}>
            Thank You! Your Gift is Being Prepared.
          </h1>
          <p style={{ color: 'var(--text-body)', marginTop: '8px', maxWidth: '540px', marginInline: 'auto' }}>
            We’ve received order <strong>{order.id}</strong> and our Colombo gifting stylists are wrapping every detail with care.
          </p>

          <div
            style={{
              marginTop: '28px',
              textAlign: 'left',
              background: 'var(--bg-ivory)',
              borderRadius: 'var(--radius-lg)',
              padding: '22px',
              border: '1px solid var(--border-soft)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
            }}
          >
            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                Delivering To
              </div>
              <div style={{ fontWeight: 700, marginTop: '4px' }}>{order.recipient}</div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-body)', display: 'flex', gap: '6px', marginTop: '4px' }}>
                <MapPin size={14} style={{ flexShrink: 0, marginTop: '3px' }} /> {order.address}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-body)', display: 'flex', gap: '6px', marginTop: '4px' }}>
                <Phone size={14} /> {order.phone}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
                Schedule &amp; Payment
              </div>
              <div style={{ fontSize: '0.88rem', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={14} color="#d94e6f" /> {order.deliveryDate || order.date} {order.timeSlot ? `• ${order.timeSlot}` : ''}
              </div>
              <div style={{ fontSize: '0.88rem', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Package size={14} color="#d94e6f" /> {order.paymentMethod}
              </div>
              <div style={{ fontSize: '0.88rem', marginTop: '6px', fontWeight: 700, color: 'var(--rose-deep)' }}>
                Total: {formatLKR(order.total)}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '24px', textAlign: 'left' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Items in This Order</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1px solid var(--border-soft)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{item.name} ×{item.qty}</div>
                    {item.customSummary && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.customSummary}</div>
                    )}
                  </div>
                  <strong>{formatLKR(item.price * item.qty)}</strong>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '28px' }}>
            <Link to="/orders" className="btn btn-primary">
              Track My Orders <ArrowRight size={16} />
            </Link>
            <Link to="/shop" className="btn btn-secondary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

