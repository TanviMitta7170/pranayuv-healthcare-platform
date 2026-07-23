
import React, { useState, useEffect } from 'react';
import { X, Package, Layout, Mail, Briefcase, MapPin, CheckCircle, AlertTriangle, Download } from 'lucide-react';
import { apiService } from '../services/apiService';
import { HomeContent, Product, ContactMessage, JobApplication, CompanyLocation } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = 'product' | 'home' | 'messages' | 'careers' | 'locations';

const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<Tab>('product');
  const [status, setStatus] = useState({ type: '', msg: '' });
  
  // Data States
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  
  // Form States
  const [product, setProduct] = useState({ name: '', description: '', price: '', category: '', imageUrl: '' });
  const [homeItem, setHomeItem] = useState<HomeContent>({ title: '', description: '', imageUrl: '', type: 'HERO' });

  useEffect(() => {
    if (isOpen) {
      if (activeTab === 'messages') apiService.getAllContacts().then(setMessages);
      if (activeTab === 'careers') apiService.getAllApplications().then(setApplications);
    }
  }, [isOpen, activeTab]);

  if (!isOpen) return null;

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.addProduct({ ...product, price: parseFloat(product.price) });
      setStatus({ type: 'success', msg: 'Product added successfully' });
    } catch (err) {
      setStatus({ type: 'error', msg: 'Failed to add product' });
    }
  };

  const handleHomeContent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.addHomeContent(homeItem);
      setStatus({ type: 'success', msg: 'Home content updated successfully' });
    } catch (err) {
      setStatus({ type: 'error', msg: 'Failed to update home content' });
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-5xl h-[85vh] rounded-[2.5rem] shadow-2xl flex overflow-hidden">
        
        {/* Sidebar Tabs */}
        <div className="w-64 bg-slate-50 border-r border-slate-100 p-6 flex flex-col gap-2">
          <div className="mb-6 px-2">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest">Admin Dashboard</h2>
          </div>
          {[
            { id: 'product', icon: Package, label: 'Products' },
            { id: 'home', icon: Layout, label: 'Home Editor' },
            { id: 'messages', icon: Mail, label: 'Inquiries' },
            { id: 'careers', icon: Briefcase, label: 'Applications' },
            { id: 'locations', icon: MapPin, label: 'Global Pins' }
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

        {/* Content Area */}
        <div className="flex-1 p-10 overflow-y-auto">
          {status.msg && (
            <div className={`mb-6 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold ${status.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
              {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
              {status.msg}
            </div>
          )}

          {activeTab === 'product' && (
            <div className="max-w-2xl">
              <h3 className="text-2xl font-black text-slate-900 mb-8">Add New Product</h3>
              <form onSubmit={handleAddProduct} className="grid grid-cols-2 gap-4">
                <input placeholder="Product Name" className="col-span-2 bg-slate-50 p-4 rounded-xl outline-none border border-transparent focus:border-teal-400" value={product.name} onChange={e => setProduct({...product, name: e.target.value})} />
                <input placeholder="Category" className="bg-slate-50 p-4 rounded-xl outline-none border border-transparent focus:border-teal-400" value={product.category} onChange={e => setProduct({...product, category: e.target.value})} />
                <input placeholder="Price" type="number" className="bg-slate-50 p-4 rounded-xl outline-none border border-transparent focus:border-teal-400" value={product.price} onChange={e => setProduct({...product, price: e.target.value})} />
                <input placeholder="Image URL" className="col-span-2 bg-slate-50 p-4 rounded-xl outline-none border border-transparent focus:border-teal-400" value={product.imageUrl} onChange={e => setProduct({...product, imageUrl: e.target.value})} />
                <textarea placeholder="Description" className="col-span-2 bg-slate-50 p-4 rounded-xl outline-none h-32 border border-transparent focus:border-teal-400" value={product.description} onChange={e => setProduct({...product, description: e.target.value})} />
                <button className="col-span-2 bg-slate-900 text-white font-bold py-4 rounded-xl mt-4 hover:bg-slate-800 transition-all">Save Product</button>
              </form>
            </div>
          )}

          {activeTab === 'messages' && (
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-8">Customer Inquiries</h3>
              <div className="space-y-4">
                {messages.length === 0 ? <p className="text-slate-400">No messages found.</p> : messages.map((m) => (
                  <div key={m.id} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-slate-900">{m.name}</h4>
                        <p className="text-xs text-teal-500 font-bold">{m.email}</p>
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{m.createdAt?.split('T')[0]}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{m.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'careers' && (
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-8">Job Applications</h3>
              <div className="grid grid-cols-1 gap-4">
                {applications.length === 0 ? <p className="text-slate-400">No applications yet.</p> : applications.map((a) => (
                  <div key={a.id} className="p-6 bg-white border border-slate-100 rounded-[2rem] shadow-sm flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900">{a.fullName}</h4>
                      <p className="text-xs text-slate-400 font-bold uppercase">{a.position}</p>
                      <p className="text-sm text-teal-500 mt-1">{a.email} • {a.phone}</p>
                    </div>
                    <a href={a.resumeUrl} target="_blank" className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-teal-100 text-slate-600 hover:text-teal-500 rounded-xl text-xs font-bold transition-all">
                      <Download className="w-4 h-4" /> RESUME
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Placeholder for other tabs */}
          {['home', 'locations'].includes(activeTab) && (
             <div className="text-center py-20">
                <Layout className="w-16 h-16 mx-auto mb-4 opacity-10" />
                <p className="text-slate-400 font-bold">Manager for {activeTab.toUpperCase()} is under deployment.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
