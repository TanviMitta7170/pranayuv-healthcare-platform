
import React, { useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { Product } from '../types';
import formatINR from '../utils/priceFormatter';
import { ShoppingCart, Plus, ArrowRight } from 'lucide-react';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hits /api/products as per the ProductController
    apiService.getProducts().then(data => {
      setProducts(Array.isArray(data) ? data : []);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <h2 className="text-sm font-extrabold text-blue-600 uppercase tracking-[0.2em] mb-4">Our Catalog</h2>
            <h3 className="text-4xl font-bold text-slate-900">Featured Products</h3>
          </div>
          <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
            Browse All Products <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-slate-200 animate-pulse h-[400px] rounded-3xl"></div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-slate-200">
             <p className="text-slate-400 font-bold italic">Our innovative medical catalog is coming soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {products.map((product) => (
              <div key={product.id} className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-blue-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {product.category}
                  </div>
                  <button className="absolute bottom-4 right-4 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-500/40 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
                      {product.name}
                    </h4>
                    {product.price && (
                      <span className="text-blue-600 font-extrabold text-lg">{formatINR(product.price)}</span>
                    )}
                  </div>
                  <p className="text-slate-500 text-sm mb-8 leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <button className="flex-1 py-3 px-6 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      Add to Cart
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                      <ArrowRight className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
