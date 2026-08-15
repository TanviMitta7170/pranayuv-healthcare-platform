import React from 'react';
import { Product } from '../types';
import { X, Mail, MessageCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  product: Product | null;
  onClose: () => void;
}

const WHATSAPP_NUMBER = '919676448550';

const fallbackSvg = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="%23eef6fb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="%230b3b5a">Image not available</text></svg>';

const ProductDetailModal: React.FC<Props> = ({ product, onClose }) => {
  if (!product) return null;

  const onImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget;
    if (img.src !== fallbackSvg) img.src = fallbackSvg;
  };

  const whatsappMsg = encodeURIComponent(`Hi, I'm interested in ${product.name}. Please share more details.`);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={e => e.stopPropagation()}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <span className="text-xs font-black uppercase tracking-widest text-teal-500 bg-teal-50 px-3 py-1 rounded-full">
              {product.category}
            </span>
            <button onClick={onClose} className="w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-all">
              <X className="w-4 h-4 text-slate-600" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="bg-slate-50 p-8 flex items-center justify-center min-h-64">
              <img
                src={product.imageUrl || fallbackSvg}
                alt={product.name}
                onError={onImgError}
                className="max-h-64 object-contain"
              />
            </div>

            {/* Info */}
            <div className="p-6 flex flex-col gap-4">
              <div>
                <h2 className="text-xl font-black text-slate-900 leading-tight mb-1">{product.name}</h2>
                <p className="text-xs text-slate-400">SKU: {product.id}</p>
              </div>

              <span className="text-xs font-bold px-3 py-1 rounded-full bg-green-100 text-green-700 w-fit">
                In Stock
              </span>

              <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3 mt-auto">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-green-500 hover:bg-green-600 text-white font-black rounded-2xl transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Message to Order
                </a>
                <a
                  href={`mailto:sales@pranayuv.com?subject=Quotation Request: ${product.name}`}
                  className="flex items-center justify-center gap-2 py-3 border-2 border-slate-200 hover:border-blue-300 text-slate-700 hover:text-teal-500 font-bold rounded-2xl transition-all hover:bg-teal-50"
                >
                  <Mail className="w-4 h-4" />
                  Email for Quotation
                </a>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="p-6 border-t border-slate-100">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {['1 Year Warranty', 'After Sales Support', 'Made in India', 'Bulk Orders'].map(f => (
                <div key={f} className="flex items-center gap-2 bg-slate-50 rounded-xl p-3">
                  <CheckCircle className="w-4 h-4 text-teal-500 shrink-0" />
                  <span className="text-xs font-bold text-slate-700">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductDetailModal;