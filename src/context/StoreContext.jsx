import React, { createContext, useContext, useState } from 'react';
import {
  PRODUCTS as INITIAL_PRODUCTS,
  CATEGORIES as INITIAL_CATEGORIES,
  OCCASIONS as INITIAL_OCCASIONS,
  BRANDS as INITIAL_BRANDS,
  INITIAL_CUSTOMERS,
  INITIAL_MESSAGES,
  SAMPLE_ORDERS,
} from '../data/catalog';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [occasions, setOccasions] = useState(INITIAL_OCCASIONS);
  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [orders, setOrders] = useState(SAMPLE_ORDERS);

  const [cart, setCart] = useState([
    {
      uid: 'gft-206-default',
      productId: 'gft-206',
      slug: 'ceylon-rose-pistachio-truffle-box',
      name: 'Ceylon Rose & Pistachio Artisan Truffle Box (16 Pcs)',
      price: 4250,
      image: '/images/cat-chocolates.jpg',
      qty: 1,
      type: 'standard',
    },
  ]);
  const [wishlist, setWishlist] = useState(['gft-201', 'gft-209', 'gft-225']);
  const [user, setUser] = useState(null);

  const [toasts, setToasts] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [welcomeFinderOpen, setWelcomeFinderOpen] = useState(false);

  const notify = (message, tone = 'rose') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addToCart = (product, qty = 1, customization = null, openDrawer = false) => {
    if (!product) return;
    const customKey = customization
      ? JSON.stringify({ ...customization, uploadedImage: customization.uploadedImage ? 'uploaded' : undefined })
      : 'default';
    const uid = `${product.id}-${customKey}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.uid === uid);
      if (existing) {
        return prev.map((item) => (item.uid === uid ? { ...item, qty: item.qty + qty } : item));
      }
      return [
        ...prev,
        {
          uid,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          qty,
          type: customization ? 'personalized' : 'standard',
          personalization: customization,
        },
      ];
    });
    notify(`Added "${product.name}" to your cart`, 'success');
    if (openDrawer) {
      setQuickViewProduct(null);
      setWelcomeFinderOpen(false);
      setCartDrawerOpen(true);
    }
  };

  const addCustomBouquetToCart = (bouquet) => {
    const uid = `bouquet-${Date.now()}`;
    setCart((prev) => [
      ...prev,
      {
        uid,
        productId: uid,
        name: `Custom Chocolate Bouquet — ${bouquet.bouquetType.name}`,
        price: bouquet.totalPrice,
        image: '/images/cat-flowers.jpg',
        qty: 1,
        type: 'custom-bouquet',
        customBouquet: bouquet,
      },
    ]);
    notify('Your customized chocolate bouquet has been added to cart!', 'success');
    setCartDrawerOpen(true);
  };

  const updateCartQty = (uid, qty) => {
    if (qty <= 0) {
      removeFromCart(uid);
      return;
    }
    setCart((prev) => prev.map((item) => (item.uid === uid ? { ...item, qty } : item)));
  };

  const removeFromCart = (uid) => {
    setCart((prev) => prev.filter((item) => item.uid !== uid));
    notify('Item removed from cart', 'rose');
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        notify(`Removed ${product?.name || 'item'} from wishlist`, 'rose');
        return prev.filter((id) => id !== productId);
      }
      notify(`Saved ${product?.name || 'item'} to wishlist`, 'success');
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const login = ({ email, name, phone, city }) => {
    const existingCust = customers.find((c) => c.email.toLowerCase() === email.toLowerCase());
    const nextUser = {
      id: existingCust?.id || `cust-${Date.now()}`,
      name: name || existingCust?.name || 'Kavindi Fernando',
      email,
      phone: phone || existingCust?.phone || '+94 77 482 1930',
      city: city || existingCust?.city || 'Colombo 05',
      address: existingCust?.address || '24 Park Road, Colombo 05',
      district: existingCust?.district || 'Colombo (01–15 & Suburbs)',
      memberSince: 'November 2026',
    };
    setUser(nextUser);
    setWelcomeFinderOpen(true);
    notify(`Welcome back, ${nextUser.name.split(' ')[0]}!`, 'success');
    return nextUser;
  };

  const register = ({ name, email, phone, address, district }) => {
    const newCust = {
      id: `cust-${Date.now()}`,
      name,
      email,
      phone: phone || '+94 77 000 0000',
      city: district?.split(' ')[0] || 'Colombo',
      district: district || 'Colombo (01–15 & Suburbs)',
      address: address || '',
      joined: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      ordersCount: 0,
      totalSpent: 0,
    };
    setCustomers((prev) => [newCust, ...prev]);
    const nextUser = { ...newCust, memberSince: 'November 2026' };
    setUser(nextUser);
    setWelcomeFinderOpen(true);
    notify(`Account created! Welcome to Giftify, ${name.split(' ')[0]}.`, 'success');
    return nextUser;
  };

  const updateProfile = (updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : updates));
    notify('Profile updated successfully', 'success');
  };

  const logout = () => {
    setUser(null);
    setWelcomeFinderOpen(false);
    notify('Signed out of Giftify', 'rose');
  };

  const placeOrder = (orderDetails) => {
    const orderId = `GF-2026-${Math.floor(1000 + Math.random() * 8999)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Processing',
      deliveryStatus: 'Order Received by Studio',
      ...orderDetails,
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    notify(`Order ${orderId} confirmed!`, 'success');
    return newOrder;
  };

  const addProduct = (productData) => {
    const id = `gft-${Date.now()}`;
    const slug = `${productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${id.slice(-4)}`;
    const catObj = categories.find((c) => c.slug === productData.category);
    const created = {
      id,
      slug,
      categoryLabel: catObj?.name || 'Gifts',
      rating: 4.9,
      reviewCount: 1,
      isFeatured: true,
      isBestseller: false,
      isNewArrival: true,
      colors: ['Blush Pink', 'Cream'],
      sizes: ['Standard'],
      gallery: [productData.image || '/images/hero-gift.jpg'],
      details: ['Quality checked by Giftify Sri Lanka', 'Gift-ready packaging included'],
      ...productData,
      inStock: Number(productData.stockQty) > 0 && productData.inStock !== false,
    };
    setProducts((prev) => [created, ...prev]);
    notify(`Product "${created.name}" added`, 'success');
  };

  const updateProduct = (id, updates) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              inStock: updates.inStock !== undefined ? updates.inStock : Number(updates.stockQty ?? p.stockQty) > 0,
            }
          : p
      )
    );
    notify('Product updated', 'success');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    notify('Product deleted', 'rose');
  };

  const updateOrderStatus = (orderId, status, deliveryStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status, deliveryStatus: deliveryStatus || o.deliveryStatus } : o
      )
    );
    notify(`Order ${orderId} marked as ${status}`, 'success');
  };

  const updateCustomer = (custId, updates) => {
    setCustomers((prev) => prev.map((c) => (c.id === custId ? { ...c, ...updates } : c)));
    notify('Customer details updated', 'success');
  };

  const addMessage = ({ customerName, email, subject, text }) => {
    const newMsg = {
      id: `msg-${Date.now()}`,
      customerName,
      email,
      subject,
      date: 'Just now',
      status: 'Open',
      thread: [{ sender: 'customer', text, time: 'Just now' }],
    };
    setMessages((prev) => [newMsg, ...prev]);
  };

  const replyToMessage = (msgId, text, sender = 'admin') => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId
          ? {
              ...m,
              status: sender === 'admin' ? 'Replied' : 'Open',
              thread: [...m.thread, { sender, text, time: 'Just now' }],
            }
          : m
      )
    );
    notify('Message sent', 'success');
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        setCategories,
        occasions,
        setOccasions,
        brands,
        setBrands,
        customers,
        messages,
        cart,
        cartCount,
        cartSubtotal,
        wishlist,
        user,
        orders,
        toasts,
        quickViewProduct,
        setQuickViewProduct,
        cartDrawerOpen,
        setCartDrawerOpen,
        welcomeFinderOpen,
        setWelcomeFinderOpen,
        addToCart,
        addCustomBouquetToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        login,
        register,
        updateProfile,
        logout,
        placeOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        updateCustomer,
        addMessage,
        replyToMessage,
        notify,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
