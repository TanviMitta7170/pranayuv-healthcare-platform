import React, { useEffect, useMemo, useState } from 'react';
import { Product } from '../types';
import { apiService } from '../services/apiService';
import ProductCard from './ProductCard';
import CategorySidebar from './CategorySidebar';
import ProductDetailModal from './ProductDetailModal';
import { resolveCatalogImageUrl } from '../utils/catalogImages';
import { Search, X } from 'lucide-react';

const Catalog: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [selected, setSelected] = useState<Product | null>(null);

  useEffect(() => {
    setLoading(true);
    apiService.getProducts().then(data => {
      if (Array.isArray(data)) {
        const mapped = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          category: p.category || 'General',
          description: p.description || '',
          specifications: p.specifications || '',
          features: p.features || [],
          imageUrl: resolveCatalogImageUrl(p.name, p.category, p.imageUrl || ''),
          price: p.price,
          inStock: typeof p.available === 'boolean'
            ? p.available
            : (typeof p.stockQuantity === 'number' ? p.stockQuantity > 0 : true),
        } as Product));
        setProducts(mapped);
      }
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach(p => map.set(p.category, (map.get(p.category) || 0) + 1));
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(p => {
      if (category && p.category !== category) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    });
  }, [products, query, category]);

  return (
    <div className="min-h-screen bg-slate-50 pt-24">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-slate-900 mb-2">Equipment Catalog</h1>
          <p className="text-slate-500">Premium hospital-grade equipment for healthcare facilities</p>
        </div>

        {/* Search */}
        <div className="relative max-w-xl mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search products, specs, categories..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full pl-12 pr-10 py-3 border-2 border-slate-200 rounded-2xl focus:border-teal-400 focus:outline-none bg-white text-sm"
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
            </button>
          )}
        </div>

        <div className="flex gap-8">
          <CategorySidebar categories={categories} active={category} onSelect={setCategory} />

          <main className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="bg-slate-200 animate-pulse h-72 rounded-2xl" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
                <p className="text-slate-500 font-semibold">No products found. Try adjusting your search or filters.</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-slate-500 mb-4 font-semibold">Showing <strong className="text-slate-800">{filtered.length}</strong> products</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map(p => (
                    <ProductCard key={p.id} product={p} onView={setSelected} />
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>

      <ProductDetailModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default Catalog;