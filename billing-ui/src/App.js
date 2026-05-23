import { useEffect, useState } from "react";
import "./App.css";


const Icon = ({ name, size = 16 }) => {
  const icons = {
    dashboard:   <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></>,
    receipt:     <><path d="M4 2h16v20l-4-2-4 2-4-2-4 2V2z"/><line x1="8" y1="9" x2="16" y2="9"/><line x1="8" y1="13" x2="14" y2="13"/></>,
    users:       <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    package:     <><path d="M12 2l9 4.9V17L12 22l-9-5.1V7L12 2z"/><polyline points="12 22 12 12"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/></>,
    chart:       <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    report:      <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></>,
    settings:    <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    search:      <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    bell:        <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>,
    plus:        <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    x:           <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    printer:     <><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></>,
    check:       <><polyline points="20 6 9 17 4 12"/></>,
    trash:       <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></>,
    cpu:         <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
    tv:          <><rect x="2" y="7" width="20" height="15" rx="2"/><polyline points="17 2 12 7 7 2"/></>,
    headphones:  <><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></>,
    smartphone:  <><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>,
    monitor:     <><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>,
    battery:     <><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/><line x1="4" y1="9" x2="4" y2="15"/><line x1="8" y1="9" x2="8" y2="15"/></>,
    camera:      <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
};


const DEMO_PRODUCTS = [
  { id: 1,  name: "iPhone 15 Pro",      sku: "APL-IP15P",  price: 134900, icon: "smartphone" },
  { id: 2,  name: "Samsung 65\" QLED",  sku: "SMS-Q65A",   price: 89990,  icon: "tv"         },
  { id: 3,  name: "Sony WH-1000XM5",   sku: "SNY-WH5",    price: 29990,  icon: "headphones" },
  { id: 4,  name: "MacBook Air M3",     sku: "APL-MBA-M3", price: 114900, icon: "monitor"    },
  { id: 5,  name: "Canon EOS R50",      sku: "CAN-R50",    price: 62995,  icon: "camera"     },
  { id: 6,  name: "Anker PowerBank",    sku: "ANK-PB26K",  price: 3499,   icon: "battery"    },
];

const DEMO_CUSTOMERS = [
  { id: 1, name: "Rahul Sharma",   initials: "RS" },
  { id: 2, name: "Priya Menon",    initials: "PM" },
  { id: 3, name: "Arjun Verma",    initials: "AV" },
  { id: 4, name: "Sneha Kulkarni", initials: "SK" },
];


const fmt = (n) =>
  "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });


export default function App() {
  const [products, setProducts]             = useState(DEMO_PRODUCTS);
  const [customers, setCustomers]           = useState(DEMO_CUSTOMERS);
  const [selectedCustomerId, setCustomerId] = useState("");
  const [cartItems, setCartItems]           = useState([]);
  const [billNo]                            = useState(() => Math.floor(10000 + Math.random() * 90000));
  const [activeNav, setActiveNav]           = useState("dashboard");
  const [searchQuery, setSearchQuery]       = useState("");

  
  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then(r => r.ok ? r.json() : null)
      .then(d => d && setProducts(d))
      .catch(() => {});

    fetch("http://localhost:8080/api/customers")
      .then(r => r.ok ? r.json() : null)
      .then(d => d && setCustomers(d))
      .catch(() => {});
  }, []);

  
  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const changeQty = (index, delta) => {
    setCartItems(prev => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) return updated.filter((_, i) => i !== index);
      updated[index] = { ...updated[index], quantity: newQty };
      return updated;
    });
  };

  const removeItem = (index) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  
  const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const gst      = subtotal * 0.18;
  const total    = subtotal + gst;

  const customerObj = customers.find(c => c.id === Number(selectedCustomerId));

  
  const generateBill = async () => {
    if (!selectedCustomerId) { alert("Please select a customer first."); return; }
    if (cartItems.length === 0) { alert("Add at least one item."); return; }

    const payload = {
      bill: { customer: { id: selectedCustomerId } },
      items: cartItems.map(i => ({
        product: { id: i.product.id },
        quantity: i.quantity,
        price: i.product.price,
      })),
    };

    try {
      await fetch("http://localhost:8080/api/bills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      alert(`Bill #${billNo} generated successfully ✅`);
    } catch {
      alert(`Bill #${billNo} created (offline mode) ✅`);
    }
    setCartItems([]);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.sku || "").toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navItems = [
    { id: "dashboard", label: "Dashboard",   icon: "dashboard" },
    { id: "invoices",  label: "Invoices",    icon: "receipt"   },
    { id: "customers", label: "Customers",   icon: "users"     },
    { id: "products",  label: "Products",    icon: "package"   },
    { id: "analytics", label: "Analytics",   icon: "chart"     },
    { id: "gst",       label: "GST Reports", icon: "report"    },
  ];

  
  return (
    <div className="app-shell">

      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Icon name="cpu" size={17} />
          </div>
          <div>
            <div className="sidebar-logo-text">ElecBill</div>
            <div className="sidebar-logo-sub">Electronics POS</div>
          </div>
        </div>

        <div className="sidebar-section-label">Main Menu</div>
        {navItems.map(n => (
          <div
            key={n.id}
            className={`nav-item ${activeNav === n.id ? "active" : ""}`}
            onClick={() => setActiveNav(n.id)}
          >
            <span className="nav-icon"><Icon name={n.icon} size={16} /></span>
            {n.label}
          </div>
        ))}

        <div className="sidebar-section-label" style={{ marginTop: "8px" }}>Account</div>
        <div className="nav-item" onClick={() => setActiveNav("settings")}>
          <span className="nav-icon"><Icon name="settings" size={16} /></span>
          Settings
        </div>

        <div className="sidebar-bottom">
          <div className="user-chip">
            <div className="user-avatar">AD</div>
            <div>
              <div className="user-name">Admin</div>
              <div className="user-role">Store Manager</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="main-content">
        <div className="topbar">
          <div className="topbar-left">
            <div className="topbar-title">New Bill</div>
            <div className="topbar-sub">{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
          </div>
          <div className="topbar-right">
            <div className="search-bar">
              <Icon name="search" size={14} />
              <input
                placeholder="Search products or SKU..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="icon-btn" aria-label="Notifications">
              <Icon name="bell" size={16} />
            </button>
          </div>
        </div>

        <div className="main-body">
          {/* Stats */}
          <div className="stats-row">
            <div className="stat-card">
              <div className="stat-card-top">
                <span className="stat-label">Today's Revenue</span>
                <div className="stat-icon"><Icon name="chart" size={15} /></div>
              </div>
              <div className="stat-value">₹2,48,500</div>
              <span className="stat-badge badge-up">↑ 12% vs yesterday</span>
            </div>
            <div className="stat-card">
              <div className="stat-card-top">
                <span className="stat-label">Bills Generated</span>
                <div className="stat-icon"><Icon name="receipt" size={15} /></div>
              </div>
              <div className="stat-value">38</div>
              <span className="stat-badge badge-info">+5 this morning</span>
            </div>
            <div className="stat-card">
              <div className="stat-card-top">
                <span className="stat-label">Pending Amount</span>
                <div className="stat-icon"><Icon name="battery" size={15} /></div>
              </div>
              <div className="stat-value">₹62,000</div>
              <span className="stat-badge badge-warn">3 unpaid bills</span>
            </div>
          </div>

          {/* Customer Select */}
          <div className="customer-box">
            <label>Select Customer</label>
            <div className="customer-select-row">
              <select
                value={selectedCustomerId}
                onChange={e => setCustomerId(e.target.value)}
              >
                <option value="">— Choose a customer —</option>
                {customers.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Products */}
          <div className="section-header">
            <span className="section-title">Product Catalog</span>
            <span className="section-count">{filteredProducts.length} items</span>
          </div>

          <div className="products-grid">
            {filteredProducts.map(p => (
              <div className="product-card" key={p.id}>
                <div className="product-card-top">
                  <div className="product-icon-wrap">
                    <Icon name={p.icon || "package"} size={17} />
                  </div>
                  <span className="product-stock">In stock</span>
                </div>
                <div className="product-name">{p.name}</div>
                <div className="product-sku">{p.sku || `SKU-${p.id}`}</div>
                <div className="product-bottom">
                  <span className="product-price">{fmt(p.price)}</span>
                  <button className="add-btn" onClick={() => addToCart(p)}>
                    + Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ── INVOICE PANEL ── */}
      <aside className="invoice-panel">
        <div className="invoice-panel-header">
          <div className="invoice-panel-title">
            <h3>Current Invoice</h3>
            <span className="inv-status">Active</span>
          </div>
          <div className="inv-meta">Bill #{billNo}</div>
          <div className="inv-date">{new Date().toLocaleString("en-IN")}</div>
        </div>

        <div className="panel-customer">
          {customerObj ? (
            <>
              <div className="cust-ava">{customerObj.initials || customerObj.name?.slice(0, 2).toUpperCase()}</div>
              <div>
                <div className="cust-info-name">{customerObj.name}</div>
                <div className="cust-info-label">Customer</div>
              </div>
            </>
          ) : (
            <>
              <div className="cust-ava" style={{ opacity: 0.4 }}>?</div>
              <div className="cust-info-label" style={{ color: "var(--slate-400)" }}>No customer selected</div>
            </>
          )}
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon"><Icon name="package" size={32} /></div>
              <p>No items added yet.</p>
              <p style={{ fontSize: "11px", opacity: 0.7 }}>Click "+ Add" on any product</p>
            </div>
          ) : (
            cartItems.map((item, i) => (
              <div className="cart-item" key={i}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="cart-item-name">{item.product.name}</div>
                  <div className="cart-item-sku">{item.product.sku || `SKU-${item.product.id}`}</div>
                </div>
                <div className="qty-controls">
                  <div className="qty-btn" onClick={() => changeQty(i, -1)}>−</div>
                  <div className="qty-number">{item.quantity}</div>
                  <div className="qty-btn" onClick={() => changeQty(i, +1)}>+</div>
                </div>
                <div className="cart-item-total">{fmt(item.product.price * item.quantity)}</div>
                <button className="remove-btn" onClick={() => removeItem(i)} aria-label="Remove item">
                  <Icon name="x" size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="totals-block">
            <div className="total-line">
              <span>Subtotal</span>
              <span className="val">{fmt(subtotal)}</span>
            </div>
            <div className="total-line">
              <span>GST (18%)</span>
              <span className="val">{fmt(gst)}</span>
            </div>
            <div className="total-line discount">
              <span>Discount</span>
              <span className="val">— ₹0.00</span>
            </div>
            <hr className="total-divider" />
            <div className="grand-total">
              <span className="label">Total</span>
              <span className="amount">{fmt(total)}</span>
            </div>
          </div>
        )}

        <div className="action-bar">
          <button
            className="btn-icon"
            onClick={() => setCartItems([])}
            aria-label="Clear cart"
          >
            <Icon name="trash" size={16} />
          </button>
          <button className="btn-print" onClick={() => window.print()}>
            <Icon name="printer" size={15} />
            Print
          </button>
          <button className="btn-generate" onClick={generateBill}>
            <Icon name="check" size={15} />
            Generate Bill
          </button>
        </div>
      </aside>

    </div>
  );
}