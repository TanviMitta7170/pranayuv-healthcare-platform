import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, X, MessageCircle, Mail, Trash2, CheckCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '919676448550';

interface CartItem {
  id: number;
  name: string;
  category: string;
  imageUrl?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  isInCart: (id: number) => boolean;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  isInCart: () => false,
  clearCart: () => {},
});

export const useEnquiryCart = () => useContext(CartContext);

// ── Floating Cart Widget ──────────────────────────────────────────────
const FloatingCart: React.FC = () => {
  const { items, removeItem, clearCart } = useEnquiryCart();
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  if (items.length === 0) return null;

  const handleWhatsApp = () => {
    const productList = items.map((p, i) => `${i + 1}. ${p.name} (${p.category})`).join('\n');
    const message = encodeURIComponent(
      `Hi, I am interested in the following products from Pranayuv / Sri Srinivasa Cleanrooms:\n\n${productList}\n\nPlease share pricing and availability details.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const handleEmail = () => {
    const productList = items.map((p, i) => `${i + 1}. ${p.name} (${p.category})`).join('\n');
    const subject = encodeURIComponent('Product Enquiry — Multiple Items');
    const body = encodeURIComponent(
      `Dear Pranayuv Team,\n\nI am interested in the following products:\n\n${productList}\n\nPlease share pricing and availability.\n\nThank you.`
    );
    window.open(`mailto:sales@pranayuv.com?subject=${subject}&body=${body}`);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-teal-500 hover:bg-teal-600 text-white rounded-full shadow-2xl shadow-teal-500/40 flex items-center justify-center transition-all"
      >
        <ShoppingCart className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-black rounded-full flex items-center justify-center">
          {items.length}
        </span>
      </motion.button>

      {/* Cart Panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => setOpen(false)} />

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Enquiry Basket</h2>
                  <p className="text-slate-400 text-sm mt-0.5">{items.length} product{items.length !== 1 ? 's' : ''} selected</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={clearCart} className="text-xs text-red-400 hover:text-red-600 font-bold flex items-center gap-1">
                    <Trash2 className="w-3.5 h-3.5" /> Clear all
                  </button>
                  <button onClick={() => setOpen(false)} className="w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-all">
                    <X className="w-4 h-4 text-slate-600" />
                  </button>
                </div>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                {items.map(item => (
                  <motion.div key={item.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 50 }}
                    className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-14 h-14 bg-white rounded-xl overflow-hidden border border-slate-200 flex-shrink-0">
                      {item.imageUrl
                        ? <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain p-1" />
                        : <div className="w-full h-full flex items-center justify-center text-slate-300 text-2xl">🏥</div>
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-900 text-sm leading-snug line-clamp-2">{item.name}</p>
                      <p className="text-xs text-teal-500 font-bold mt-0.5">{item.category}</p>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="w-8 h-8 text-slate-300 hover:text-red-400 hover:bg-red-50 rounded-xl flex items-center justify-center transition-all flex-shrink-0">
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>

              {/* Actions */}
              <div className="px-6 py-5 border-t border-slate-100 space-y-3">
                <p className="text-xs text-slate-400 text-center mb-4">
                  Send your enquiry for all {items.length} selected products at once
                </p>
                <button onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-green-500 hover:bg-green-600 text-white font-black rounded-2xl transition-all shadow-lg shadow-green-500/20">
                  <MessageCircle className="w-5 h-5" />
                  Message to Order via WhatsApp
                </button>
                <button onClick={handleEmail}
                  className="w-full flex items-center justify-center gap-3 py-4 border-2 border-slate-200 hover:border-teal-300 text-slate-700 hover:text-teal-600 font-bold rounded-2xl transition-all hover:bg-teal-50">
                  <Mail className="w-5 h-5" />
                  Email for Quotation
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

// ── Provider ──────────────────────────────────────────────────────────
export const EnquiryCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((item: CartItem) => {
    setItems(prev => prev.find(p => p.id === item.id) ? prev : [...prev, item]);
  }, []);

  const removeItem = useCallback((id: number) => {
    setItems(prev => prev.filter(p => p.id !== id));
  }, []);

  const isInCart = useCallback((id: number) => {
    return items.some(p => p.id === id);
  }, [items]);

  const clearCart = useCallback(() => setItems([]), []);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, isInCart, clearCart }}>
      {children}
      <FloatingCart />
    </CartContext.Provider>
  );
};

export default EnquiryCartProvider;