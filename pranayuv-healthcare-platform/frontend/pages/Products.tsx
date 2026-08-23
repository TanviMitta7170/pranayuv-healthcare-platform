import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { apiService } from '../services/apiService';
import { Product } from '../types';
import { Plus, Check, Filter, Search, MessageCircle, Mail } from 'lucide-react';
import { resolveCatalogImageUrl } from '../utils/catalogImages';
import { useEnquiryCart } from '../components/EnquiryCart';

const WHATSAPP_NUMBER = '919676448550';
const toSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const ProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const { addItem, removeItem, isInCart } = useEnquiryCart();

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    apiService.getProducts().then(data => {
      const mapped = Array.isArray(data)
        ? data.map((product: any) => ({
            ...product,
            imageUrl: resolveCatalogImageUrl(product.name, product.category, product.imageUrl)
          }))
        : [];
      setProducts(mapped);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = (product.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (product.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleProductClick = (product: Product) => {
    if (product.id) navigate(`/products/${product.id}`);
    else navigate(`/products/${toSlug(product.name)}`);
  };

  const handleCartToggle = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    if (isInCart(product.id)) {
      removeItem(product.id);
    } else {
      addItem({ id: product.id, name: product.name, category: product.category, imageUrl: product.imageUrl });
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <motion.section initial="hidden" animate="visible" variants={fadeInUp}
        className="relative pt-32 pb-20 bg-gradient-to-br from-slate-900 via-teal-900 to-teal-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-bold mb-6">
            Our Products
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
            Healthcare{' '}
            <span className="bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent">Equipment</span>
          </h1>
          <p className="text-xl text-teal-100 leading-relaxed">
            Premium hospital-grade equipment — add products to your enquiry basket and get a quote for all at once
          </p>
        </div>
      </motion.section>

      {/* Search & Filter */}
      <section className="py-8 bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-2xl w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="text" placeholder="Search products..." value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-2xl focus:border-teal-400 focus:outline-none transition-all" />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              <Filter className="w-5 h-5 text-slate-500 flex-shrink-0" />
              {categories.map((category) => (
                <button key={category} onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === category ? 'bg-teal-500 text-white shadow-lg' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              {selectedCategory === 'All' ? 'All Products' : `${selectedCategory} Products`}
            </h2>
            <p className="text-slate-600">{filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found</p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3,4,5,6].map(i => <div key={i} className="bg-slate-200 animate-pulse h-96 rounded-3xl" />)}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">No products found</h3>
              <p className="text-slate-600">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredProducts.map((product, index) => {
                const inCart = isInCart(product.id);
                return (
                  <motion.div key={product.id || product.name}
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.05 }}
                    whileHover={{ y: -8 }}
                    className={`group bg-white rounded-[2rem] overflow-hidden border shadow-sm hover:shadow-2xl transition-all duration-500 ${
                      inCart ? 'border-teal-300 ring-2 ring-teal-200' : 'border-slate-100'
                    }`}
                  >
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden bg-slate-100 cursor-pointer"
                      onClick={() => handleProductClick(product)}>
                      <img
                        src={product.imageUrl || resolveCatalogImageUrl(product.name, product.category)}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-teal-500 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {product.category}
                      </div>
                      {inCart && (
                        <div className="absolute top-4 right-4 bg-teal-500 text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1">
                          <Check className="w-3 h-3" /> Added
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <h4 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-teal-500 transition-colors mb-2 cursor-pointer line-clamp-2"
                        onClick={() => handleProductClick(product)}>
                        {product.name}
                      </h4>
                      <p className="text-slate-500 text-sm mb-5 leading-relaxed line-clamp-2">{product.description}</p>

                      <div className="flex items-center gap-2">
                        {/* Add to Enquiry */}
                        <button
                          onClick={(e) => handleCartToggle(e, product)}
                          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all ${
                            inCart
                              ? 'bg-teal-500 text-white hover:bg-red-500'
                              : 'bg-slate-100 text-slate-700 hover:bg-teal-500 hover:text-white'
                          }`}
                        >
                          {inCart ? <><Check className="w-4 h-4" /> Added to Enquiry</> : <><Plus className="w-4 h-4" /> Add to Enquiry</>}
                        </button>
                        {/* Single product WhatsApp */}
                        <a
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I'm interested in ${product.name}. Please share more details.`)}`}
                          target="_blank" rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          className="w-11 h-11 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded-xl transition-all flex-shrink-0"
                          title="Message on WhatsApp"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                        {/* Single product email */}
                        <a
                          href={`mailto:sales@pranayuv.com?subject=Quotation: ${product.name}`}
                          onClick={e => e.stopPropagation()}
                          className="w-11 h-11 flex items-center justify-center border-2 border-slate-200 hover:border-teal-300 text-slate-500 hover:text-teal-500 rounded-xl transition-all flex-shrink-0"
                          title="Email for quote"
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;