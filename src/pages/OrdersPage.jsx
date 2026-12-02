import React from 'react';
import { Link } from 'react-router-dom';
import { Package, MapPin, Phone, ArrowRight } from 'lucide-react';
import { formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">Track Your Surprises</div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3rem)' }}>My Orders</h1>
          <p className="section-subtitle">
            View order status, Sri Lankan delivery addresses, and personalized gift box details.
          </p>
        </div>
      </section>

      <section className="section-sm">
        <div className="container" style={{ maxWidth: '920px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {orders.length === 0 ? (
            <div className="card" style={{ padding: '48px 24px', textAlign: 'center' }}>
              <Package size={40} color="#d94e6f" style={{ margin: '0 auto 12px' }} />
              <h2 style={{ fontSize: '1.75rem', marginBottom: '8px' }}>No Orders Yet</h2>
              <Link to="/shop" className="btn btn-primary">Explore Gifts</Link>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="card" style={{ padding: '24px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                    paddingBottom: '14px',
                    borderBottom: '1px solid var(--border-soft)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Order ID • {order.date}</div>
                    <strong style={{ fontSize: '1.15rem', color: 'var(--text-dark)' }}>{order.id}</strong>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span className={`badge ${order.status.includes('Delivered') ? 'badge-success' : 'badge-rose'}`}>
                      {order.status}
                    </span>
                    <strong style={{ fontSize: '1.1rem', color: 'var(--rose-deep)' }}>
                      {formatLKR(order.total)}
                    </strong>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', padding: '14px 0', fontSize: '0.86rem', color: 'var(--text-body)' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <MapPin size={15} color="#d94e6f" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>
                      <strong>{order.recipient}</strong> — {order.address}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={15} color="#d94e6f" />
                    <span>{order.phone} • {order.paymentMethod}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'var(--bg-ivory)', padding: '14px', borderRadius: '12px' }}>
                  {order.items.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '0.88rem' }}>
                      <div>
                        <strong>{item.name}</strong> ×{item.qty}
                        {item.customSummary && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.customSummary}</div>
                        )}
                      </div>
                      <span>{formatLKR(item.price * item.qty)}</span>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
                  <Link to={`/order-confirmation/${order.id}`} className="btn btn-ghost btn-sm">
                    View Full Receipt <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

