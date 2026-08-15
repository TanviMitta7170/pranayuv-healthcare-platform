import React, { useState, useEffect } from 'react';
import { X, Package, Layout, Mail, Briefcase, MapPin, CheckCircle, AlertTriangle, Download, DollarSign, MessageCircle, Search, Edit2, Save } from 'lucide-react';
import { apiService } from '../services/apiService';
import { HomeContent, Product, ContactMessage, JobApplication } from '../types';

const WHATSAPP_ADMIN = '919676448550';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = 'prices' | 'product' | 'messages' | 'careers';

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<Tab>('prices');
  const [status, setStatus] = useState({ type: '', msg: '' });

  // Price Management
  const [products, setProducts] = useState<(Product & { editPrice: string; saving: boolean })[]>([]);
  const [priceSearch, setPriceSearch] = useState('');
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Messages
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);

  // Add Product
  const [product, setProduct] = useState({ name: '', description: '', price: '', category: '', imageUrl: '' });

  useEffect(() => {
    if (!isOpen) return;
    if (activeTab === 'prices') {
      setLoadingProducts(true);
      apiService.getProducts().then((data: any[]) => {
        setProducts(data.map(p => ({ ...p, editPrice: p.price != null ? String(p.price) : '', saving: false })));
        setLoadingProducts(false);
      }).catch(() => setLoadingProducts(false));
    }
    if (activeTab === 'messages') apiService.getAllContacts().then(setMessages).catch(() => {});
    if (activeTab === 'careers') apiService.getAllApplications().then(setApplications).catch(() => {});
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  // ── Price save ─────────────────────────────────────────────────────
  const handleSavePrice = async (productId: number, newPrice: string) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, saving: true } : p));
    try {
      const target = products.find(p => p.id === productId)!;
      await apiService.updateProduct(productId, { ...target, price: parseFloat(newPrice) || 0 });
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, price: parseFloat(newPrice) || 0, saving: false } : p));
      setStatus({ type: 'success', msg: `Price updated for "${target.name}"` });
      setTimeout(() => setStatus({ type: '', msg: '' }), 3000);
    } catch {
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, saving: false } : p));
      setStatus({ type: 'error', msg: 'Failed to update price. Make sure you are logged in as admin.' });
    }
  };

  const filteredProducts = products.filter(p =>
    p.name?.toLowerCase().includes(priceSearch.toLowerCase()) ||
    p.category?.toLowerCase().includes(priceSearch.toLowerCase())
  );

  // ── WhatsApp reply link ─────────────────────────────────────────────
  const makeWhatsAppLink = (m: ContactMessage) => {
    const text = encodeURIComponent(
      `New enquiry from *${m.name}*\nEmail: ${m.email}\nSubject: ${m.subject}\n\n${m.message}`
    );
    return `https://wa.me/${WHATSAPP_ADMIN}?text=${text}`;
  };

  // ── Add product ─────────────────────────────────────────────────────
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.addProduct({ ...product, price: parseFloat(product.price) });
      setStatus({ type: 'success', msg: 'Product added successfully' });
      setProduct({ name: '', description: '', price: '', category: '', imageUrl: '' });
    } catch {
      setStatus({ type: 'error', msg: 'Failed to add product' });
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-6xl h-[90vh] rounded-[2.5rem] shadow-2xl flex overflow-hidden">

        {/* Sidebar */}
        <div className="w-60 bg-slate-50 border-r border-slate-100 p-6 flex flex-col gap-2 flex-shrink-0">
          <div className="mb-6 px-2">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest">Admin Dashboard</h2>
          </div>
          {[
            { id: 'prices', icon: DollarSign, label: 'Price Manager' },
            { id: 'messages', icon: Mail, label: 'Inquiries' },
            { id: 'careers', icon: Briefcase, label: 'Applications' },
            { id: 'product', icon: Package, label: 'Add Product' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all ${activeTab === tab.id ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' : 'text-slate-500 hover:bg-white hover:text-teal-500'}`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
          <button onClick={onClose} className="mt-auto flex items-center gap-3 px-4 py-3.5 text-slate-400 hover:text-red-500 font-bold text-sm">
            <X className="w-4 h-4" /> Exit
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          {status.msg && (
            <div className={`mb-6 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold ${status.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
              {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
              {status.msg}
            </div>
          )}

          {/* ── PRICE MANAGER ── */}
          {activeTab === 'prices' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Price Manager</h3>
                  <p className="text-slate-500 text-sm mt-1">Update product prices — only visible to admin, not shown to customers</p>
                </div>
                <span className="bg-teal-50 text-teal-600 text-xs font-black px-3 py-1 rounded-full">{products.length} Products</span>
              </div>

              {/* Search */}
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name or category..."
                  value={priceSearch}
                  onChange={e => setPriceSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-teal-400 focus:outline-none text-sm"
                />
              </div>

              {loadingProducts ? (
                <div className="space-y-3">
                  {[1,2,3,4,5].map(i => <div key={i} className="h-16 bg-slate-100 animate-pulse rounded-2xl" />)}
                </div>
              ) : (
                <div className="space-y-2">
                  {/* Header */}
                  <div className="grid grid-cols-12 gap-4 px-4 py-2 text-xs font-black text-slate-400 uppercase tracking-widest">
                    <span className="col-span-1">#</span>
                    <span className="col-span-5">Product Name</span>
                    <span className="col-span-3">Category</span>
                    <span className="col-span-3">Price (₹)</span>
                  </div>
                  {filteredProducts.map((p) => (
                    <div key={p.id} className="grid grid-cols-12 gap-4 px-4 py-3 bg-slate-50 hover:bg-teal-50/50 rounded-2xl border border-transparent hover:border-teal-100 transition-all items-center">
                      <span className="col-span-1 text-xs text-slate-400 font-bold">{p.id}</span>
                      <span className="col-span-5 text-sm font-semibold text-slate-800 leading-snug">{p.name}</span>
                      <span className="col-span-3 text-xs text-teal-600 font-bold bg-teal-50 px-2 py-1 rounded-lg w-fit">{p.category}</span>
                      <div className="col-span-3 flex items-center gap-2">
                        <input
                          type="number"
                          value={p.editPrice}
                          onChange={e => setProducts(prev => prev.map(prod => prod.id === p.id ? { ...prod, editPrice: e.target.value } : prod))}
                          placeholder="0"
                          className="w-24 px-3 py-2 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm font-bold"
                        />
                        <button
                          onClick={() => handleSavePrice(p.id, p.editPrice)}
                          disabled={p.saving}
                          className="p-2 bg-teal-500 hover:bg-teal-600 disabled:bg-slate-300 text-white rounded-xl transition-all"
                          title="Save price"
                        >
                          {p.saving ? <span className="text-xs px-1">...</span> : <Save className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  ))}
                  {filteredProducts.length === 0 && (
                    <p className="text-center text-slate-400 py-10">No products found</p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ── MESSAGES ── */}
          {activeTab === 'messages' && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Customer Inquiries</h3>
                  <p className="text-slate-500 text-sm mt-1">All form submissions — reply via WhatsApp or email</p>
                </div>
                <span className="bg-teal-50 text-teal-600 text-xs font-black px-3 py-1 rounded-full">{messages.length} messages</span>
              </div>
              <div className="space-y-4">
                {messages.length === 0 ? (
                  <p className="text-slate-400 text-center py-10">No messages yet.</p>
                ) : messages.map((m) => (
                  <div key={m.id} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-slate-900">{m.name}</h4>
                        <p className="text-xs text-teal-500 font-bold">{m.email}</p>
                        {m.subject && <p className="text-xs text-slate-400 mt-0.5">Subject: {m.subject}</p>}
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{m.createdAt?.split('T')[0]}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{m.message}</p>
                    <div className="flex gap-3">
                      <a
                        href={makeWhatsAppLink(m)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-xs font-black transition-all"
                      >
                        <MessageCircle className="w-4 h-4" /> Reply on WhatsApp
                      </a>
                      <a
                        href={`mailto:${m.email}?subject=Re: ${m.subject || 'Your enquiry'}&body=Dear ${m.name},%0D%0A%0D%0AThank you for contacting Pranayuv.%0D%0A%0D%0A`}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-black transition-all"
                      >
                        <Mail className="w-4 h-4" /> Reply via Email
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── CAREERS ── */}
          {activeTab === 'careers' && (
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-8">Job Applications</h3>
              <div className="grid grid-cols-1 gap-4">
                {applications.length === 0 ? (
                  <p className="text-slate-400 text-center py-10">No applications yet.</p>
                ) : applications.map((a) => (
                  <div key={a.id} className="p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900">{a.fullName}</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase">{a.position}</p>
                      <p className="text-sm text-teal-500 mt-1">{a.email} • {a.phone}</p>
                    </div>
                    <a href={a.resumeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-teal-100 text-slate-600 hover:text-teal-500 rounded-xl text-xs font-bold transition-all">
                      <Download className="w-4 h-4" /> RESUME
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── ADD PRODUCT ── */}
          {activeTab === 'product' && (
            <div className="max-w-2xl">
              <h3 className="text-2xl font-black text-slate-900 mb-8">Add New Product</h3>
              <form onSubmit={handleAddProduct} className="grid grid-cols-2 gap-4">
                <input placeholder="Product Name" required className="col-span-2 bg-slate-50 p-4 rounded-xl outline-none border border-transparent focus:border-teal-400" value={product.name} onChange={e => setProduct({...product, name: e.target.value})} />
                <input placeholder="Category" required className="bg-slate-50 p-4 rounded-xl outline-none border border-transparent focus:border-teal-400" value={product.category} onChange={e => setProduct({...product, category: e.target.value})} />
                <input placeholder="Price (₹)" type="number" className="bg-slate-50 p-4 rounded-xl outline-none border border-transparent focus:border-teal-400" value={product.price} onChange={e => setProduct({...product, price: e.target.value})} />
                <input placeholder="Image URL" className="col-span-2 bg-slate-50 p-4 rounded-xl outline-none border border-transparent focus:border-teal-400" value={product.imageUrl} onChange={e => setProduct({...product, imageUrl: e.target.value})} />
                <textarea placeholder="Description" className="col-span-2 bg-slate-50 p-4 rounded-xl outline-none h-32 border border-transparent focus:border-teal-400" value={product.description} onChange={e => setProduct({...product, description: e.target.value})} />
                <button className="col-span-2 bg-slate-900 text-white font-bold py-4 rounded-xl mt-4 hover:bg-slate-800 transition-all">Save Product</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;