import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft, ChevronRight, Heart, Mail, MessageCircle, ChevronDown, ChevronUp,
  CheckCircle, Package, Ruler, Wrench, Shield, Award, ArrowRight, Send, User, AtSign,
  RotateCcw, Play, Pause
} from 'lucide-react';
import { apiService } from '../services/apiService';
import { resolveCatalogImageUrl } from '../utils/catalogImages';
import LoadingSpinner from '../components/LoadingSpinner';
import ICUBedShowcase from '../components/ICUBedShowcase';
import AttendantBedShowcase from '../components/AttendantBedShowcase';

interface Product {
  id: number;
  name: string;
  description: string;
  brand?: string;
  price?: number;
  category?: string;
  imageUrl?: string;
  stockQuantity?: number;
  available?: boolean;
}

function parseSpecs(description: string) {
  const specs: { label: string; value: string }[] = [];
  const sizeMatch = description.match(/Size[-–]?\s*([LWHlwh\d\s,\-"°]+(?:to\s*\d+)?)/i);
  if (sizeMatch) specs.push({ label: 'Dimensions', value: sizeMatch[1].trim() });
  const heightMatch = description.match(/Height\s*Adjust(?:ment)?\s*[Ff]rom\s*([\d"]+)\s*[Tt]o\s*([\d"]+)/i);
  if (heightMatch) specs.push({ label: 'Height Adjustment', value: `${heightMatch[1]}" – ${heightMatch[2]}"` });
  const foamMatch = description.match(/(HD Foam|Memory Foam|Standard Foam)/i);
  if (foamMatch) specs.push({ label: 'Mattress Type', value: foamMatch[1] });
  const panelMatch = description.match(/(ABS Panel|SS Panel|Heavy ABS|Stainless Steel Panel)/i);
  if (panelMatch) specs.push({ label: 'Panel Material', value: panelMatch[1] });
  const railingMatch = description.match(/(Collapsible Side Railings?|Drop Down Side Railings?|Heavy ABS Side Railings?|ABS Side Railings?)/i);
  if (railingMatch) specs.push({ label: 'Side Railings', value: railingMatch[1] });
  return specs;
}

function parseFunctions(description: string): string[] {
  const functions: string[] = [];
  const fnMap: Record<string, string> = {
    'Back Rest': 'Back Rest Adjustment',
    'Knee Rest': 'Knee Rest Adjustment',
    'Height': 'Height (Hi-Lo) Adjustment',
    'Trendelenburg': 'Trendelenburg & Reverse',
    'Leg Rest': 'Leg Rest Adjustment',
  };
  Object.entries(fnMap).forEach(([key, label]) => {
    if (description.toLowerCase().includes(key.toLowerCase())) functions.push(label);
  });
  return functions;
}

type ProductViewerId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;

const PRODUCT_FRAME_CONFIG: Record<ProductViewerId, { angles: number[] }> = {
  1:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  2:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  3:  { angles: Array.from({ length: 12 }, (_, i) => i * 15) },
  4:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  5:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  6:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  7:  { angles: Array.from({ length: 12 }, (_, i) => i * 15) },
  8:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  9:  { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  10: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  11: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  12: { angles: Array.from({ length: 24 }, (_, i) => i * 15) },
  13: { angles: Array.from({ length: 12 }, (_, i) => i * 15) },
};

const InlineViewer360: React.FC<{ productId: ProductViewerId; productName: string }> = ({ productId, productName }) => {
  const { angles: ANGLES } = PRODUCT_FRAME_CONFIG[productId];
  const TOTAL_FRAMES = ANGLES.length;

  const [currentFrame, setCurrentFrame] = useState(0);
  const [isAutoSpinning, setIsAutoSpinning] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [allLoaded, setAllLoaded] = useState(false);

  const dragStartX = useRef<number>(0);
  const dragStartFrame = useRef<number>(0);
  const autoSpinRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getImagePath = (angle: number) => {
    const deg = String(angle).padStart(3, '0');
    return `/assets/360/Products-${productId}-${deg}.jpg`;
  };

  useEffect(() => {
    setLoadedCount(0); setAllLoaded(false); setCurrentFrame(0);
    let loaded = 0;
    ANGLES.forEach(angle => {
      const img = new Image();
      img.onload = () => { loaded++; setLoadedCount(loaded); if (loaded === TOTAL_FRAMES) setAllLoaded(true); };
      img.onerror = () => { loaded++; setLoadedCount(loaded); if (loaded === TOTAL_FRAMES) setAllLoaded(true); };
      img.src = getImagePath(angle);
    });
  }, [productId]);

  useEffect(() => {
    if (isAutoSpinning && allLoaded && !isDragging) {
      autoSpinRef.current = setInterval(() => setCurrentFrame(f => (f + 1) % TOTAL_FRAMES), 80);
    } else { if (autoSpinRef.current) clearInterval(autoSpinRef.current); }
    return () => { if (autoSpinRef.current) clearInterval(autoSpinRef.current); };
  }, [isAutoSpinning, allLoaded, isDragging, TOTAL_FRAMES]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => { setIsDragging(true); setIsAutoSpinning(false); dragStartX.current = e.clientX; dragStartFrame.current = currentFrame; }, [currentFrame]);
  const handleMouseMove = useCallback((e: React.MouseEvent) => { if (!isDragging) return; setCurrentFrame(((dragStartFrame.current - Math.round((e.clientX - dragStartX.current) / 12)) % TOTAL_FRAMES + TOTAL_FRAMES) % TOTAL_FRAMES); }, [isDragging, TOTAL_FRAMES]);
  const handleMouseUp = useCallback(() => setIsDragging(false), []);
  const handleTouchStart = useCallback((e: React.TouchEvent) => { setIsDragging(true); setIsAutoSpinning(false); dragStartX.current = e.touches[0].clientX; dragStartFrame.current = currentFrame; }, [currentFrame]);
  const handleTouchMove = useCallback((e: React.TouchEvent) => { if (!isDragging) return; setCurrentFrame(((dragStartFrame.current - Math.round((e.touches[0].clientX - dragStartX.current) / 12)) % TOTAL_FRAMES + TOTAL_FRAMES) % TOTAL_FRAMES); }, [isDragging, TOTAL_FRAMES]);
  const handleTouchEnd = useCallback(() => setIsDragging(false), []);

  return (
    <div className="relative w-full h-full flex flex-col">
      <div className={`relative flex-1 flex items-center justify-center overflow-hidden select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
        {!allLoaded && (
          <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center z-10 gap-3">
            <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div className="h-full bg-teal-500 rounded-full" animate={{ width: `${(loadedCount / TOTAL_FRAMES) * 100}%` }} transition={{ duration: 0.2 }} />
            </div>
            <p className="text-xs text-slate-500 font-medium">Loading 360° view… {loadedCount}/{TOTAL_FRAMES}</p>
          </div>
        )}
        {ANGLES.map((angle, i) => (
          <img key={angle} src={getImagePath(angle)} alt={`${productName} at ${angle}°`}
            className={`absolute inset-0 w-full h-full object-contain p-6 transition-opacity duration-0 ${i === currentFrame ? 'opacity-100' : 'opacity-0'}`}
            draggable={false} />
        ))}
        {allLoaded && isAutoSpinning && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/30 text-white text-xs px-3 py-1.5 rounded-full pointer-events-none backdrop-blur-sm">
            <span>↔</span><span>Drag to rotate</span>
          </div>
        )}
        {allLoaded && <div className="absolute top-3 right-12 bg-white/70 backdrop-blur-sm border border-slate-200 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-full">{ANGLES[currentFrame]}°</div>}
        <div className="absolute top-3 left-3 bg-teal-500 text-white text-xs font-black px-2.5 py-1 rounded-full z-10">360°</div>
      </div>
      {allLoaded && (
        <div className="flex items-center gap-2 px-4 py-2 border-t border-slate-100 bg-white/80 backdrop-blur-sm">
          <button onClick={() => setIsAutoSpinning(v => !v)}
            className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border transition-all ${isAutoSpinning ? 'bg-teal-500 text-white border-teal-500' : 'bg-white text-slate-600 border-slate-200 hover:border-teal-400'}`}>
            {isAutoSpinning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {isAutoSpinning ? 'Pause' : 'Spin'}
          </button>
          <button onClick={() => { setCurrentFrame(0); setIsAutoSpinning(false); }}
            className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border border-slate-200 text-slate-600 hover:border-teal-400 transition-all">
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
          <input type="range" min={0} max={TOTAL_FRAMES - 1} value={currentFrame}
            onChange={e => { setCurrentFrame(Number(e.target.value)); setIsAutoSpinning(false); }}
            className="flex-1 h-1.5 rounded-full appearance-none bg-slate-200 accent-teal-500 cursor-pointer" />
        </div>
      )}
    </div>
  );
};

const SpecPanel: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }> = ({ title, icon, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-200 rounded-2xl overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-6 py-4 bg-slate-50 hover:bg-slate-100 transition-colors">
        <div className="flex items-center gap-3"><span className="text-teal-500">{icon}</span><span className="font-bold text-slate-800">{title}</span></div>
        {open ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
            <div className="px-6 py-5 bg-white">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MessageForm: React.FC<{ productName: string }> = ({ productName }) => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');
    try {
      await apiService.submitContact({ name: form.name, email: form.email, subject: `Product Enquiry: ${productName}`, message: form.message });
      setStatus('success'); setForm({ name: '', email: '', message: '' });
    } catch { setStatus('error'); }
  };
  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-teal-100 rounded-2xl flex items-center justify-center"><MessageCircle className="w-5 h-5 text-teal-500" /></div>
        <div><h3 className="font-black text-slate-900">Send us a Message</h3><p className="text-xs text-slate-400">We'll get back to you within 24 hours</p></div>
      </div>
      {status === 'success' ? (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle className="w-8 h-8 text-green-500" /></div>
          <h4 className="font-black text-slate-900 mb-2">Message Sent!</h4>
          <p className="text-slate-500 text-sm">We've received your enquiry and will respond shortly.</p>
          <button onClick={() => setStatus('idle')} className="mt-4 text-teal-500 font-bold text-sm hover:underline">Send another message</button>
        </motion.div>
      ) : (
        <div className="space-y-3">
          <div className="relative"><User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="text" placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm transition-all" /></div>
          <div className="relative"><AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" /><input type="email" placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm transition-all" /></div>
          <textarea placeholder={`I'm interested in ${productName}. Please send me more details...`} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 focus:outline-none text-sm transition-all resize-none" />
          {status === 'error' && <p className="text-red-500 text-xs font-bold">Something went wrong. Please try again.</p>}
          <button onClick={handleSubmit} disabled={status === 'sending' || !form.name || !form.email || !form.message}
            className="w-full flex items-center justify-center gap-2 py-3 bg-teal-500 hover:bg-teal-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-black rounded-xl transition-all">
            {status === 'sending' ? (<span className="flex items-center gap-2"><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Sending...</span>) : (<><Send className="w-4 h-4" /> Send Message</>)}
          </button>
          <p className="text-xs text-slate-400 text-center">Sends to <span className="font-bold text-slate-500">info@pranayuv.com</span></p>
        </div>
      )}
    </div>
  );
};

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorited, setIsFavorited] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) { setError('No product ID'); setLoading(false); return; }
      try {
        setLoading(true); setError(null);
        let data: Product | null = null;
        const numericId = Number(id);
        if (!isNaN(numericId) && numericId > 0) { try { data = await apiService.getProductById(numericId); } catch { } }
        if (!data) {
          const all = await apiService.getProducts();
          const slug = id.toLowerCase().replace(/-/g, ' ');
          data = all.find((p: Product) => p.name.toLowerCase() === slug || p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === id.toLowerCase() || String(p.id) === id) || null;
        }
        if (!data) throw new Error('Product not found');
        data.imageUrl = resolveCatalogImageUrl(data.name, data.category, data.imageUrl);
        setProduct(data);
        try {
          const all = await apiService.getProducts();
          const related = all.filter((p: Product) => p.category === data!.category && p.id !== data!.id).slice(0, 3).map((p: Product) => ({ ...p, imageUrl: resolveCatalogImageUrl(p.name, p.category, p.imageUrl) }));
          setRelatedProducts(related);
        } catch { }
      } catch (err) { setError(err instanceof Error ? err.message : 'Failed to load product'); }
      finally { setLoading(false); }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="flex justify-center items-center min-h-screen pt-24"><LoadingSpinner /></div>;
  if (error || !product) return (
    <div className="max-w-7xl mx-auto px-6 py-32 text-center pt-40">
      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6"><Package className="w-10 h-10 text-red-400" /></div>
      <h2 className="text-3xl font-black text-slate-900 mb-4">Product Not Found</h2>
      <p className="text-slate-500 mb-8 max-w-md mx-auto">{error || 'The product you requested could not be found.'}</p>
      <button onClick={() => navigate('/products')} className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 text-white font-bold rounded-2xl hover:bg-teal-600 transition-all"><ChevronLeft className="w-5 h-5" /> Back to Products</button>
    </div>
  );

  const specs = parseSpecs(product.description || '');
  const functions = parseFunctions(product.description || '');

  // ── Map DB id to viewer id — add new products here ──
  const viewerProductId: ProductViewerId | undefined =
    product.id === 31 ? 1 :
    product.id === 32 ? 2 :
    product.id === 33 ? 3 :
    product.id === 34 ? 4 :
    product.id === 35 ? 5 :
    product.id === 36 ? 6 :
    product.id === 37 ? 7 :
    product.id === 38 ? 8 :
    product.id === 39 ? 9 :
    product.id === 40 ? 10 :
    product.id === 41 ? 11 :
    product.id === 42 ? 12 :
    product.id === 43 ? 13 :
    undefined;

  return (
    <div className="min-h-screen bg-slate-50 pt-24">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <nav className="flex items-center gap-2 text-sm text-slate-500">
          <Link to="/" className="hover:text-teal-500 transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/products" className="hover:text-teal-500 transition-colors">Products</Link>
          {product.category && (<><ChevronRight className="w-3 h-3" /><Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-teal-500 transition-colors">{product.category}</Link></>)}
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-700 font-medium truncate max-w-xs">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 aspect-square">
              {viewerProductId ? (
                <InlineViewer360 productId={viewerProductId} productName={product.name} />
              ) : (
                <>
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-contain p-6" onError={(e) => { (e.target as HTMLImageElement).src = ''; (e.target as HTMLImageElement).style.display = 'none'; }} />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-300"><Package className="w-24 h-24 mb-4" /><p className="font-bold text-slate-400">Product Image</p><p className="text-sm text-slate-300 mt-1">Catalog screenshot coming soon</p></div>
                  )}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.available && <span className="bg-green-500 text-white text-xs font-black px-3 py-1 rounded-full">In Stock</span>}
                    {product.brand && <span className="bg-teal-500 text-white text-xs font-black px-3 py-1 rounded-full">{product.brand}</span>}
                  </div>
                </>
              )}
              <button onClick={() => setIsFavorited(!isFavorited)} className="absolute top-4 right-4 w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:scale-110 transition-transform z-20">
                <Heart className={`w-5 h-5 transition-colors ${isFavorited ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[{ icon: Shield, label: '1 Year Warranty' }, { icon: Award, label: 'After Sales Support' }, { icon: CheckCircle, label: 'Made in India' }].map(({ icon: Icon, label }) => (
                <div key={label} className="bg-white rounded-2xl p-3 flex items-center gap-2 border border-slate-100 shadow-sm"><Icon className="w-4 h-4 text-teal-500 shrink-0" /><span className="text-xs font-bold text-slate-700">{label}</span></div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex flex-col gap-6">
            {product.category && (<Link to={`/products?category=${encodeURIComponent(product.category)}`} className="inline-block"><span className="text-xs font-black uppercase tracking-widest text-teal-500 bg-teal-50 px-3 py-1 rounded-full hover:bg-teal-100 transition-colors">{product.category}</span></Link>)}
            <h1 className="text-3xl lg:text-4xl font-black text-slate-900 leading-tight">{product.name}</h1>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold w-fit ${product.available ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'}`}>
              <span className={`w-2 h-2 rounded-full ${product.available ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`} />
              {product.available ? `In Stock${product.stockQuantity ? ` (${product.stockQuantity} units)` : ''}` : 'Out of Stock'}
            </div>
            <p className="text-slate-600 leading-relaxed">{product.description}</p>
            {specs.length > 0 && (
              <div className="grid grid-cols-2 gap-3">
                {specs.map(s => (<div key={s.label} className="bg-slate-50 rounded-xl p-3 border border-slate-100"><p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">{s.label}</p><p className="text-sm font-black text-slate-800">{s.value}</p></div>))}
              </div>
            )}
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-green-500 hover:bg-green-600 text-white font-black rounded-2xl transition-all shadow-lg shadow-green-500/20 hover:-translate-y-0.5"><MessageCircle className="w-5 h-5" /> Message to Order</button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3.5 border-2 border-slate-200 hover:border-blue-300 text-slate-700 hover:text-teal-500 font-bold rounded-2xl transition-all hover:bg-teal-50"><Mail className="w-5 h-5" /> Email for Quote</button>
            </div>
            <MessageForm productName={product.name} />
          </motion.div>
        </div>

        {product.category && ['ICU Beds', 'Hospital Beds'].includes(product.category) && (
          <ICUBedShowcase
            description={product.description || ''}
            productName={product.name}
            productId={
              product.id === 31 ? 1 :
              product.id === 32 ? 2 :
              product.id === 33 ? 3 :
              product.id === 34 ? 4 :
              product.id === 35 ? 5 :
              product.id === 36 ? 6 :
              product.id === 37 ? 7 :
              product.id === 38 ? 8 :
              product.id === 39 ? 9 :
              product.id === 40 ? 10 :
              product.id === 41 ? 11 :
              product.id === 42 ? 12 :
              product.id === 43 ? 13 :
              undefined}
          />
        )}
        {product.category === 'Attendant Beds' && (<AttendantBedShowcase description={product.description || ''} productName={product.name} />)}

        <div className="mb-16">
          <h2 className="text-2xl font-black text-slate-900 mb-6">Technical Details</h2>
          <div className="space-y-3">
            {functions.length > 0 && (
              <SpecPanel title="Functional Capabilities" icon={<Wrench className="w-5 h-5" />} defaultOpen>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {functions.map(fn => (<div key={fn} className="flex items-center gap-3 p-3 bg-teal-50 rounded-xl"><CheckCircle className="w-4 h-4 text-teal-500 shrink-0" /><span className="text-sm font-semibold text-slate-700">{fn}</span></div>))}
                </div>
              </SpecPanel>
            )}
            {specs.length > 0 && (
              <SpecPanel title="Dimensional Specifications" icon={<Ruler className="w-5 h-5" />} defaultOpen>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-slate-100"><th className="text-left py-2 pr-8 text-slate-500 font-bold uppercase tracking-wider text-xs">Parameter</th><th className="text-left py-2 text-slate-500 font-bold uppercase tracking-wider text-xs">Value</th></tr></thead>
                    <tbody>{specs.map((s, i) => (<tr key={s.label} className={i % 2 === 0 ? 'bg-slate-50' : 'bg-white'}><td className="py-3 pr-8 font-bold text-slate-700 rounded-l-xl pl-3">{s.label}</td><td className="py-3 text-slate-600 rounded-r-xl">{s.value}</td></tr>))}</tbody>
                  </table>
                </div>
              </SpecPanel>
            )}
            <SpecPanel title="Standard Features & Accessories" icon={<Package className="w-5 h-5" />}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {['Wheels / Castor Wheels', 'Mattress & Pillow Included', 'Bed Fixing IV Road', 'HD Foam Mattress', 'Collapsible Side Railings', '1 Year Warranty', 'After Sales Support', 'Custom Manufacturing Available', 'Bulk Orders Supported', 'Made in India'].map(feature => (
                  <div key={feature} className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500 shrink-0" /><span className="text-sm text-slate-600">{feature}</span></div>
                ))}
              </div>
            </SpecPanel>
            <SpecPanel title="Certifications & Quality" icon={<Shield className="w-5 h-5" />}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['Premium Quality', 'Advanced Engineering', 'Reliable & Long Lasting', 'Trusted by Healthcare Professionals'].map(cert => (
                  <div key={cert} className="text-center p-4 bg-teal-50 rounded-2xl border border-teal-100"><Award className="w-6 h-6 text-teal-500 mx-auto mb-2" /><p className="text-xs font-bold text-slate-700 leading-tight">{cert}</p></div>
                ))}
              </div>
            </SpecPanel>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-slate-900">More in {product.category}</h2>
              <Link to={`/products?category=${encodeURIComponent(product.category || '')}`} className="flex items-center gap-1 text-teal-500 font-bold text-sm hover:text-teal-600 transition-colors">View all <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedProducts.map(rp => (
                <motion.div key={rp.id} whileHover={{ y: -4 }} onClick={() => navigate(`/products/${rp.id}`)} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-all">
                  <div className="aspect-square bg-slate-50 flex items-center justify-center p-4">
                    {rp.imageUrl ? (<img src={rp.imageUrl} alt={rp.name} className="w-full h-full object-contain" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />) : (<Package className="w-12 h-12 text-slate-300" />)}
                  </div>
                  <div className="p-4"><p className="font-bold text-slate-800 text-sm leading-snug line-clamp-2">{rp.name}</p></div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;