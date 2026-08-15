import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { apiService } from '../services/apiService';
import { Product } from '../types';
import { MessageCircle, Mail, ArrowRight } from 'lucide-react';
import { resolveCatalogImageUrl } from '../utils/catalogImages';

const WHATSAPP_NUMBER = '919676448550';

const Products: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiService.getProducts().then(data => {
      const mapped = Array.isArray(data)
        ? data.slice(0, 3).map((product: any) => ({
            ...product,
            imageUrl: resolveCatalogImageUrl(product.name, product.category, product.imageUrl)
          }))
        : [];
      setProducts(mapped);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 bg-teal-100 text-teal-600 text-sm font-bold rounded-full uppercase tracking-widest mb-3">
              Our Products
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              Featured Equipment
            </h2>
            <p className="text-slate-500 text-lg mt-3 max-w-xl">
              Premium hospital-grade equipment trusted by healthcare professionals
            </p>
          </div>
          <Link
            to="/products"
            className="hidden md:flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl transition-all hover:-translate-y-0.5 shadow-lg shadow-teal-500/20"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => <div key={i} className="bg-slate-200 animate-pulse h-96 rounded-3xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id || product.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                {/* Image */}
                <div
                  className="relative h-56 overflow-hidden bg-slate-100 cursor-pointer"
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  <img
                    src={product.imageUrl || resolveCatalogImageUrl(product.name, product.category)}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-teal-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {product.category}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h4
                    className="text-lg font-bold text-slate-900 leading-tight group-hover:text-teal-500 transition-colors mb-2 cursor-pointer"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    {product.name}
                  </h4>
                  <p className="text-slate-500 text-sm mb-5 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I'm interested in ${product.name}. Please share more details.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={e => e.stopPropagation()}
                      className="flex-1 py-2.5 px-4 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Message to Order
                    </a>
                    <a
                      href={`mailto:sales@pranayuv.com?subject=Quotation: ${product.name}`}
                      onClick={e => e.stopPropagation()}
                      className="py-2.5 px-4 border-2 border-slate-200 hover:border-teal-300 text-slate-600 hover:text-teal-500 rounded-xl font-bold text-sm flex items-center justify-center transition-all hover:bg-teal-50"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Mobile View All Button */}
        <div className="mt-10 text-center md:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-teal-500/20"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Desktop View All */}
        <div className="mt-10 text-center hidden md:block">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-teal-500 hover:text-teal-600 font-bold transition-colors"
          >
            Browse all 108 products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;