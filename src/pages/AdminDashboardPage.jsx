import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  MessageSquare,
  FolderTree,
  Plus,
  Trash2,
  Edit3,
  Send,
  Search,
  Eye,
  X,
} from 'lucide-react';
import { MONTHLY_REVENUE, formatLKR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const TABS = [
  { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Product Management', icon: Package },
  { id: 'orders', label: 'Order Management', icon: ShoppingCart },
  { id: 'customers', label: 'Customer Management', icon: Users },
  { id: 'messages', label: 'Website Messaging', icon: MessageSquare },
  { id: 'taxonomy', label: 'Categories & Occasions', icon: FolderTree },
];

export default function AdminDashboardPage() {
  const {
    products,
    categories,
    setCategories,
    brands,
    setBrands,
    occasions,
    setOccasions,
    orders,
    customers,
    messages,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    updateCustomer,
    replyToMessage,
    notify,
  } = useStore();

  const [activeTab, setActiveTab] = useState('overview');

  // Product Form State
  const [editingProdId, setEditingProdId] = useState(null);
  const [prodForm, setProdForm] = useState({
    name: '',
    brand: 'Giftify Studio',
    category: 'cosmetics',
    recipient: 'women',
    price: 3500,
    originalPrice: '',
    stockQty: 15,
    image: '/images/hero-gift.jpg',
    shortDescription: '',
    inStock: true,
  });

  // Order Detail Modal
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Customer Search & Edit
  const [custSearch, setCustSearch] = useState('');
  const [editingCust, setEditingCust] = useState(null);

  // Messaging Reply
  const [activeMsgId, setActiveMsgId] = useState(messages[0]?.id || null);
  const [replyText, setReplyText] = useState('');

  // Taxonomy Add Inputs
  const [newCatName, setNewCatName] = useState('');
  const [newBrandName, setNewBrandName] = useState('');
  const [newOccName, setNewOccName] = useState('');

  const availableCount = products.filter((p) => p.inStock).length;
  const outOfStockCount = products.length - availableCount;
  const maxRevenue = Math.max(...MONTHLY_REVENUE.map((m) => m.revenue));

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!prodForm.name.trim()) {
      notify('Product name is required', 'rose');
      return;
    }
    const payload = {
      ...prodForm,
      price: Number(prodForm.price),
      originalPrice: prodForm.originalPrice ? Number(prodForm.originalPrice) : null,
      stockQty: Number(prodForm.stockQty),
      description: prodForm.shortDescription || prodForm.name,
      occasions: ['birthday', 'special-moments'],
    };
    if (editingProdId) {
      updateProduct(editingProdId, payload);
      setEditingProdId(null);
    } else {
      addProduct(payload);
    }
    setProdForm({
      name: '',
      brand: 'Giftify Studio',
      category: 'cosmetics',
      recipient: 'women',
      price: 3500,
      originalPrice: '',
      stockQty: 15,
      image: '/images/hero-gift.jpg',
      shortDescription: '',
      inStock: true,
    });
  };

  const startEditProduct = (p) => {
    setEditingProdId(p.id);
    setProdForm({
      name: p.name,
      brand: p.brand,
      category: p.category,
      recipient: p.recipient,
      price: p.price,
      originalPrice: p.originalPrice || '',
      stockQty: p.stockQty ?? 10,
      image: p.image,
      shortDescription: p.shortDescription || '',
      inStock: p.inStock,
    });
  };

  const handleProdPhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProdForm((prev) => ({ ...prev, image: String(reader.result) }));
    reader.readAsDataURL(file);
  };

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(custSearch.toLowerCase()) ||
      c.email.toLowerCase().includes(custSearch.toLowerCase()) ||
      c.city.toLowerCase().includes(custSearch.toLowerCase())
  );

  const activeMessage = messages.find((m) => m.id === activeMsgId) || messages[0];

  return (
    <div className="min-h-[80vh] bg-[#fdf5ef] py-8">
      <div className="container">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <span className="badge badge-rose">Giftify Store Admin</span>
            <h1 className="text-3xl sm:text-4xl font-display font-semibold mt-1">Admin Control Panel</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
          {/* Sidebar Navigation */}
          <aside className="card p-3 space-y-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                    active ? 'bg-[#d94e6f] text-white shadow-sm' : 'text-[#59474b] hover:bg-[#fce9ee]'
                  }`}
                >
                  <Icon size={17} /> {tab.label}
                </button>
              );
            })}
          </aside>

          {/* Main Content */}
          <div className="space-y-6">
            {activeTab === 'overview' && (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                  {[
                    { label: 'Total Products', value: products.length },
                    { label: 'Total Orders', value: orders.length },
                    { label: 'Total Customers', value: customers.length },
                    { label: 'Available Products', value: availableCount },
                    { label: 'Out of Stock', value: outOfStockCount },
                  ].map((stat) => (
                    <div key={stat.label} className="card p-4">
                      <div className="text-xs text-[#8a7579] font-semibold">{stat.label}</div>
                      <div className="font-display text-3xl font-bold text-[#9c2b48] mt-1">{stat.value}</div>
                    </div>
                  ))}
                </div>

                {/* Monthly Revenue Chart + Sales Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="card p-6">
                    <h2 className="text-2xl font-display font-semibold mb-1">Monthly Revenue (LKR)</h2>
                    <p className="text-xs text-[#8a7579] mb-5">Last 6 months across Sri Lanka</p>
                    <div className="flex items-end gap-3 h-48 pt-4">
                      {MONTHLY_REVENUE.map((item) => {
                        const heightPct = Math.round((item.revenue / maxRevenue) * 100);
                        return (
                          <div key={item.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                            <span className="text-[10px] font-bold text-[#9c2b48]">
                              {Math.round(item.revenue / 1000)}k
                            </span>
                            <div
                              className="w-full rounded-t-lg bg-gradient-to-t from-[#d94e6f] to-[#f8b4c4] transition-all"
                              style={{ height: `${heightPct}%` }}
                            />
                            <span className="text-xs font-semibold text-[#59474b]">{item.month}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="card p-6">
                    <h2 className="text-2xl font-display font-semibold mb-4">Recent Orders</h2>
                    <div className="space-y-3">
                      {orders.slice(0, 4).map((o) => (
                        <div key={o.id} className="flex items-center justify-between p-3 rounded-xl bg-[#fffbf7] border border-[#f0dfd9] text-sm">
                          <div>
                            <strong className="text-[#2c2023]">{o.id}</strong>
                            <div className="text-xs text-[#8a7579]">{o.recipient} • {o.date}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-[#9c2b48]">{formatLKR(o.total)}</div>
                            <span className="badge badge-rose text-[10px]">{o.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'products' && (
              <div className="space-y-6">
                <form onSubmit={handleSaveProduct} className="card p-6 space-y-4">
                  <h2 className="text-2xl font-display font-semibold">
                    {editingProdId ? 'Edit Product' : 'Add New Product'}
                  </h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="field-label">Product Name *</label>
                      <input
                        className="input"
                        value={prodForm.name}
                        onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                        placeholder="e.g., Rose Satin Perfume"
                      />
                    </div>
                    <div>
                      <label className="field-label">Brand</label>
                      <select
                        className="select"
                        value={prodForm.brand}
                        onChange={(e) => setProdForm({ ...prodForm, brand: e.target.value })}
                      >
                        {brands.map((b) => (
                          <option key={b.id} value={b.name}>{b.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="field-label">Category</label>
                      <select
                        className="select"
                        value={prodForm.category}
                        onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.slug}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="field-label">Price (LKR)</label>
                      <input
                        type="number"
                        className="input"
                        value={prodForm.price}
                        onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="field-label">Original Price (Optional Discount)</label>
                      <input
                        type="number"
                        className="input"
                        value={prodForm.originalPrice}
                        onChange={(e) => setProdForm({ ...prodForm, originalPrice: e.target.value })}
                        placeholder="e.g., 4500"
                      />
                    </div>
                    <div>
                      <label className="field-label">Stock Quantity</label>
                      <input
                        type="number"
                        className="input"
                        value={prodForm.stockQty}
                        onChange={(e) => setProdForm({ ...prodForm, stockQty: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="field-label">Product Photo URL or Upload</label>
                      <div className="flex gap-2">
                        <input
                          className="input"
                          value={prodForm.image}
                          onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                        />
                        <label className="btn btn-secondary btn-sm cursor-pointer shrink-0">
                          Upload
                          <input type="file" accept="image/*" onChange={handleProdPhotoUpload} className="hidden" />
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="field-label">Short Description</label>
                      <input
                        className="input"
                        value={prodForm.shortDescription}
                        onChange={(e) => setProdForm({ ...prodForm, shortDescription: e.target.value })}
                        placeholder="Brief highlights..."
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button type="submit" className="btn btn-primary btn-sm">
                      <Plus size={15} /> {editingProdId ? 'Save Changes' : 'Add Product'}
                    </button>
                    {editingProdId && (
                      <button type="button" onClick={() => setEditingProdId(null)} className="btn btn-secondary btn-sm">
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>

                <div className="card p-6 overflow-x-auto">
                  <h2 className="text-2xl font-display font-semibold mb-4">Catalogue ({products.length})</h2>
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#f0dfd9] text-xs uppercase text-[#8a7579]">
                        <th className="py-2 pr-3">Product</th>
                        <th className="py-2 pr-3">Brand</th>
                        <th className="py-2 pr-3">Price</th>
                        <th className="py-2 pr-3">Stock</th>
                        <th className="py-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p) => (
                        <tr key={p.id} className="border-b border-[#f0dfd9]/60">
                          <td className="py-3 pr-3 flex items-center gap-3">
                            <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                              <div className="font-semibold">{p.name}</div>
                              <div className="text-xs text-[#8a7579]">{p.categoryLabel}</div>
                            </div>
                          </td>
                          <td className="py-3 pr-3">{p.brand}</td>
                          <td className="py-3 pr-3 font-bold text-[#9c2b48]">{formatLKR(p.price)}</td>
                          <td className="py-3 pr-3">
                            <button
                              type="button"
                              onClick={() => updateProduct(p.id, { inStock: !p.inStock, stockQty: p.inStock ? 0 : 12 })}
                              className={`badge ${p.inStock ? 'badge-success' : 'bg-[#2c2023] text-white'}`}
                            >
                              {p.inStock ? `In Stock (${p.stockQty})` : 'Out of Stock'}
                            </button>
                          </td>
                          <td className="py-3 text-right space-x-2 whitespace-nowrap">
                            <button type="button" onClick={() => startEditProduct(p)} className="p-1.5 text-[#59474b] hover:text-[#d94e6f]" aria-label="Edit">
                              <Edit3 size={15} />
                            </button>
                            <button type="button" onClick={() => deleteProduct(p.id)} className="p-1.5 text-[#8a7579] hover:text-red-600" aria-label="Delete">
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="card p-6 overflow-x-auto">
                <h2 className="text-2xl font-display font-semibold mb-4">All Orders ({orders.length})</h2>
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#f0dfd9] text-xs uppercase text-[#8a7579]">
                      <th className="py-2 pr-3">Order ID</th>
                      <th className="py-2 pr-3">Recipient &amp; Address</th>
                      <th className="py-2 pr-3">Total</th>
                      <th className="py-2 pr-3">Status</th>
                      <th className="py-2 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} className="border-b border-[#f0dfd9]/60">
                        <td className="py-3 pr-3 font-bold">
                          {o.id}
                          <div className="text-xs font-normal text-[#8a7579]">{o.date}</div>
                        </td>
                        <td className="py-3 pr-3">
                          <div className="font-semibold">{o.recipient}</div>
                          <div className="text-xs text-[#8a7579]">{o.address}</div>
                        </td>
                        <td className="py-3 pr-3 font-bold text-[#9c2b48]">{formatLKR(o.total)}</td>
                        <td className="py-3 pr-3">
                          <select
                            className="select py-1.5 px-2.5 text-xs w-auto"
                            value={o.status}
                            onChange={(e) => updateOrderStatus(o.id, e.target.value, `Updated: ${e.target.value}`)}
                          >
                            <option>Processing</option>
                            <option>Out for Delivery</option>
                            <option>Delivered</option>
                            <option>Cancelled</option>
                          </select>
                        </td>
                        <td className="py-3 text-right">
                          <button type="button" onClick={() => setSelectedOrder(o)} className="btn btn-secondary btn-sm">
                            <Eye size={14} /> Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'customers' && (
              <div className="card p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-display font-semibold">Customers ({filteredCustomers.length})</h2>
                  <div className="relative w-64">
                    <input
                      className="input pr-9"
                      placeholder="Search name, email, city..."
                      value={custSearch}
                      onChange={(e) => setCustSearch(e.target.value)}
                    />
                    <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8a7579]" />
                  </div>
                </div>

                {editingCust && (
                  <div className="p-4 rounded-xl bg-[#fdf5ef] border border-[#f0dfd9] grid sm:grid-cols-3 gap-3 items-end">
                    <div>
                      <label className="field-label">Customer Name</label>
                      <input className="input" value={editingCust.name} onChange={(e) => setEditingCust({ ...editingCust, name: e.target.value })} />
                    </div>
                    <div>
                      <label className="field-label">Phone</label>
                      <input className="input" value={editingCust.phone} onChange={(e) => setEditingCust({ ...editingCust, phone: e.target.value })} />
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          updateCustomer(editingCust.id, editingCust);
                          setEditingCust(null);
                        }}
                        className="btn btn-primary btn-sm"
                      >
                        Save
                      </button>
                      <button type="button" onClick={() => setEditingCust(null)} className="btn btn-secondary btn-sm">
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {filteredCustomers.map((c) => (
                    <div key={c.id} className="p-4 rounded-xl border border-[#f0dfd9] flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <strong className="text-base">{c.name}</strong>
                        <div className="text-xs text-[#59474b]">{c.email} • {c.phone}</div>
                        <div className="text-xs text-[#8a7579]">{c.address}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right text-xs">
                          <div className="font-bold text-[#9c2b48]">{formatLKR(c.totalSpent)}</div>
                          <div className="text-[#8a7579]">{c.ordersCount} orders</div>
                        </div>
                        <button type="button" onClick={() => setEditingCust(c)} className="btn btn-secondary btn-sm">
                          <Edit3 size={13} /> Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5">
                <div className="card p-3 space-y-2">
                  <h2 className="text-xl font-display font-semibold px-2 pt-1">Customer Inbox</h2>
                  {messages.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMsgId(m.id)}
                      className={`w-full text-left p-3 rounded-xl border transition ${
                        activeMessage?.id === m.id ? 'bg-[#fff2f5] border-[#d94e6f]' : 'bg-white border-[#f0dfd9]'
                      }`}
                    >
                      <div className="flex justify-between text-xs font-bold">
                        <span>{m.customerName}</span>
                        <span className="text-[#d94e6f]">{m.status}</span>
                      </div>
                      <div className="text-xs text-[#59474b] truncate mt-0.5">{m.subject}</div>
                    </button>
                  ))}
                </div>

                {activeMessage && (
                  <div className="card p-6 flex flex-col gap-4">
                    <div>
                      <h3 className="text-2xl font-display font-semibold">{activeMessage.subject}</h3>
                      <div className="text-xs text-[#8a7579]">{activeMessage.customerName} ({activeMessage.email})</div>
                    </div>

                    <div className="space-y-3 bg-[#fdf5ef] p-4 rounded-xl max-h-72 overflow-y-auto">
                      {activeMessage.thread.map((msg, i) => (
                        <div
                          key={i}
                          className={`p-3 rounded-xl text-sm max-w-[85%] ${
                            msg.sender === 'admin'
                              ? 'ml-auto bg-[#d94e6f] text-white'
                              : 'bg-white border border-[#f0dfd9] text-[#2c2023]'
                          }`}
                        >
                          <div>{msg.text}</div>
                          <div className="text-[10px] opacity-75 mt-1">{msg.time}</div>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!replyText.trim()) return;
                        replyToMessage(activeMessage.id, replyText.trim(), 'admin');
                        setReplyText('');
                      }}
                      className="flex gap-2"
                    >
                      <input
                        className="input"
                        placeholder="Write reply or order update..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                      />
                      <button type="submit" className="btn btn-primary">
                        <Send size={15} /> Send
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'taxonomy' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="card p-5 space-y-3">
                  <h3 className="text-xl font-display font-semibold">Categories</h3>
                  <div className="flex gap-2">
                    <input className="input py-2" placeholder="New category..." value={newCatName} onChange={(e) => setNewCatName(e.target.value)} />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        if (!newCatName.trim()) return;
                        setCategories((prev) => [
                          ...prev,
                          { id: `cat-${Date.now()}`, name: newCatName.trim(), slug: newCatName.toLowerCase().replace(/\s+/g, '-'), description: 'Custom category', image: '/images/hero-gift.jpg', itemCount: 0 },
                        ]);
                        setNewCatName('');
                        notify('Category added', 'success');
                      }}
                    >
                      Add
                    </button>
                  </div>
                  <ul className="space-y-1.5 text-sm">
                    {categories.map((c) => (
                      <li key={c.id} className="flex justify-between items-center p-2 rounded-lg bg-[#fffbf7] border border-[#f0dfd9]">
                        <span>{c.name}</span>
                        <button type="button" onClick={() => setCategories((prev) => prev.filter((x) => x.id !== c.id))} className="text-[#8a7579] hover:text-red-600">
                          <Trash2 size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card p-5 space-y-3">
                  <h3 className="text-xl font-display font-semibold">Brands</h3>
                  <div className="flex gap-2">
                    <input className="input py-2" placeholder="New brand..." value={newBrandName} onChange={(e) => setNewBrandName(e.target.value)} />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        if (!newBrandName.trim()) return;
                        setBrands((prev) => [...prev, { id: `b-${Date.now()}`, name: newBrandName.trim(), origin: 'Sri Lanka', tagline: 'Partner Brand' }]);
                        setNewBrandName('');
                        notify('Brand added', 'success');
                      }}
                    >
                      Add
                    </button>
                  </div>
                  <ul className="space-y-1.5 text-sm">
                    {brands.map((b) => (
                      <li key={b.id} className="flex justify-between items-center p-2 rounded-lg bg-[#fffbf7] border border-[#f0dfd9]">
                        <span>{b.name}</span>
                        <button type="button" onClick={() => setBrands((prev) => prev.filter((x) => x.id !== b.id))} className="text-[#8a7579] hover:text-red-600">
                          <Trash2 size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card p-5 space-y-3">
                  <h3 className="text-xl font-display font-semibold">Occasions</h3>
                  <div className="flex gap-2">
                    <input className="input py-2" placeholder="New occasion..." value={newOccName} onChange={(e) => setNewOccName(e.target.value)} />
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        if (!newOccName.trim()) return;
                        setOccasions((prev) => [
                          ...prev,
                          { id: `occ-${Date.now()}`, name: newOccName.trim(), slug: newOccName.toLowerCase().replace(/\s+/g, '-'), tagline: 'Celebrate', description: 'Special occasion', image: '/images/hero-gift.jpg', accent: '#FCE9EE', giftCount: 0 },
                        ]);
                        setNewOccName('');
                        notify('Occasion added', 'success');
                      }}
                    >
                      Add
                    </button>
                  </div>
                  <ul className="space-y-1.5 text-sm">
                    {occasions.map((o) => (
                      <li key={o.id} className="flex justify-between items-center p-2 rounded-lg bg-[#fffbf7] border border-[#f0dfd9]">
                        <span>{o.name}</span>
                        <button type="button" onClick={() => setOccasions((prev) => prev.filter((x) => x.id !== o.id))} className="text-[#8a7579] hover:text-red-600">
                          <Trash2 size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Inspection Modal (including Uploaded Photos & Custom Quotes) */}
      {selectedOrder && (
        <div className="modal-backdrop" onClick={() => setSelectedOrder(null)}>
          <div className="modal-card p-6 sm:p-8 max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedOrder(null)} aria-label="Close order details">
              <X size={18} />
            </button>
            <span className="badge badge-rose">Order {selectedOrder.id}</span>
            <h2 className="text-2xl font-display font-semibold mt-2 mb-4">
              {selectedOrder.recipient} — {formatLKR(selectedOrder.total)}
            </h2>
            <p className="text-sm text-[#59474b] mb-4">
              Address: {selectedOrder.address} • Phone: {selectedOrder.phone} • Payment: {selectedOrder.paymentMethod}
            </p>
            <div className="space-y-3">
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#fdf5ef] border border-[#f0dfd9] flex gap-3 items-start">
                  {item.customPhoto && (
                    <img src={item.customPhoto} alt="Customer uploaded" className="w-16 h-16 rounded-lg object-cover border border-[#f0dfd9]" />
                  )}
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{item.name} ×{item.qty}</div>
                    {item.customSummary && <div className="text-xs text-[#9c2b48] mt-1">{item.customSummary}</div>}
                    {item.customQuote && <div className="text-xs italic text-[#59474b] mt-0.5">Quote: &ldquo;{item.customQuote}&rdquo;</div>}
                  </div>
                  <strong className="text-sm">{formatLKR(item.price * item.qty)}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
