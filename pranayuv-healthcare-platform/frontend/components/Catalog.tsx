import React, { useEffect, useMemo, useState } from 'react';
import '../src/styles/ui/tokens.css';
import '../src/styles/ui/layout.css';
import '../src/styles/ui/buttons.css';
import '../src/styles/ui/catalog.css';
import '../src/styles/ui/modal.css';
import styles from './Catalog.module.css';
import { SAMPLE_PRODUCTS } from '../sampleData/products';
import { Product } from '../types';
import { apiService } from '../services/apiService';
import ProductCard from './ProductCard';
import CategorySidebar from './CategorySidebar';
import ProductDetailModal from './ProductDetailModal';
import { resolveCatalogImageUrl } from '../utils/catalogImages';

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
        // Map backend Product into frontend Product shape safely
        const mapped = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          category: p.category || 'General',
          description: p.description || '',
          specifications: p.specifications || '',
          features: p.features || [],
          imageUrl: resolveCatalogImageUrl(p.name, p.category, p.imageUrl || p.image || ''),
          price: p.price,
          inStock: typeof p.available === 'boolean'
            ? p.available
            : (typeof p.stockQuantity === 'number' ? p.stockQuantity > 0 : true)
        } as Product));
        setProducts(mapped);
      } else {
        // Fallback to sample data
        setProducts(SAMPLE_PRODUCTS.map((product) => ({
          ...product,
          imageUrl: resolveCatalogImageUrl(product.name, product.category, product.imageUrl)
        })) as Product[]);
      }
    }).catch(() => {
      setProducts(SAMPLE_PRODUCTS.map((product) => ({
        ...product,
        imageUrl: resolveCatalogImageUrl(product.name, product.category, product.imageUrl)
      })) as Product[]);
    }).finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach(p => map.set(p.category, (map.get(p.category) || 0) + 1));
    return Array.from(map.entries()).map(([name, count]) => ({ name, count }));
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(p => {
      if (category && (p.category || 'General') !== category) return false;
      if (!q) return true;
      return (
        (p.name || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.specifications || '').toLowerCase().includes(q)
      );
    });
  }, [products, query, category]);

  return (
    <div className="catalog-page">
      <div className="catalog-container">
        <header className="catalog-header">
            <div className="catalog-title">
            <div className={`${styles.logoBox} catalog-logo`}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 7C3 5.89543 3.89543 5 5 5H19C20.1046 5 21 5.89543 21 7V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V7Z" stroke="#0b3b5a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <div>
              <h1 className={styles.title}>Pranayuv Medical — Equipment Catalog</h1>
              <div className={`${styles.subtitle} catalog-subtitle`}>Premium hospital-grade equipment for enterprise healthcare facilities</div>
            </div>
          </div>

          <div className="catalog-toolbar">
            <input className="search-input" placeholder="Search products, specs, categories" value={query} onChange={e => setQuery(e.target.value)} />
            <button className="clear-button" onClick={() => { setQuery(''); setCategory(null); }}>Reset</button>
          </div>
        </header>

        <div className="catalog-body">
          <CategorySidebar categories={categories} active={category} onSelect={(c) => setCategory(c)} />

          <main>
            {loading ? (
              <div className="loading-state">Loading catalog — please wait…</div>
            ) : (
              <>
                <div className="catalog-meta">
                  <div className="kicker">Showing <strong>{filtered.length}</strong> products</div>
                </div>
                {filtered.length === 0 ? (
                  <div className="empty-state">No products found. Try adjusting filters or search terms.</div>
                ) : (
                  <section className="product-grid">
                    {filtered.map(p => (
                      <ProductCard key={p.id} product={p} onView={(prod) => setSelected(prod)} />
                    ))}
                  </section>
                )}
              </>
            )}
          </main>
        </div>

        <ProductDetailModal product={selected} onClose={() => setSelected(null)} />
      </div>
    </div>
  );
};

export default Catalog;
