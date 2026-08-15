import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronRight, ChevronDown, LogOut, Settings, User as UserIcon } from 'lucide-react';
import AuthModal from './AuthModal';
import AdminPanel from './AdminPanel';
import { apiService } from '../services/apiService';

const PRODUCT_CATEGORIES = [
  { name: 'ICU Beds', icon: '🛏️', items: ['Five Function Series', 'Three Function Series', 'Two Function Series', 'Single Function Series'] },
  { name: 'Hospital Beds', icon: '🏥', items: ['Semi Fowler Beds', 'Plain Beds', 'Pediatric Beds', 'Reclining Beds'] },
  { name: 'Attendant Beds', icon: '👥', items: ['Wooden Deluxe', 'With Storage', 'With Lockers', 'Standard'] },
  { name: 'Lockers', icon: '🗄️', items: ['Deluxe Series', 'Standard Series', 'Bedside Lockers', 'Bed Side Stands'] },
  { name: 'Treatment Tables', icon: '🔬', items: ['Hydraulic Tables', 'Electric Tables', 'Examination Couches', 'Labor Tables'] },
  { name: 'Mobile Equipment', icon: '🚑', items: ['Emergency Trolleys', 'Stretcher Trolleys', 'Crash Carts', 'OT Carts'] },
  { name: 'Utility Equipments', icon: '🔧', items: ['Foot Steps', 'Bowl Stands', 'Bed Screens', 'Baby Cradles'] },
  { name: 'Stools/IV Stands', icon: '💉', items: ['Revolving Stools SS', 'Revolving Stools PC', 'Multipurpose Stools', 'IV Stands'] },
  { name: 'Utility Trolleys', icon: '🧰', items: ['Oxygen Cylinder Trolleys', 'Bio Waste Trolleys', 'Instrument Trolleys', 'Drug Trolleys'] },
];

const MegaMenu: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const navigate = useNavigate();
  const handleCategory = (category: string) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
    onClose();
  };
  return (
    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[900px] max-w-[95vw] bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-50">
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 px-8 py-4 flex items-center justify-between">
        <div>
          <h3 className="text-white font-black text-lg">Product Catalog</h3>
          <p className="text-teal-100 text-xs font-medium mt-0.5">108 products across 9 categories</p>
        </div>
        <button onClick={() => { navigate('/products'); onClose(); }} className="text-white text-xs font-bold bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full flex items-center gap-1.5 transition-all">
          View All <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      <div className="p-6 grid grid-cols-3 gap-3">
        {PRODUCT_CATEGORIES.map((cat) => (
          <button key={cat.name} onClick={() => handleCategory(cat.name)} className="text-left p-4 rounded-2xl hover:bg-teal-50 border border-transparent hover:border-teal-100 transition-all group">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xl">{cat.icon}</span>
              <span className="font-bold text-slate-800 text-sm group-hover:text-teal-500 transition-colors">{cat.name}</span>
            </div>
            <div className="space-y-0.5 pl-8">
              {cat.items.map((item) => (
                <p key={item} className="text-xs text-slate-400 group-hover:text-slate-500 transition-colors">{item}</p>
              ))}
            </div>
          </button>
        ))}
      </div>
      <div className="border-t border-slate-100 px-8 py-3 bg-slate-50 flex items-center justify-between">
        <p className="text-xs text-slate-500">Sri Srinivasa Cleanrooms · Premium Healthcare Equipment</p>
        <div className="flex gap-2">
          {['ICU Beds', 'Treatment Tables', 'Utility Trolleys'].map(tag => (
            <button key={tag} onClick={() => handleCategory(tag)} className="text-xs px-3 py-1 bg-teal-100 text-teal-600 rounded-full font-semibold hover:bg-teal-200 transition-all">{tag}</button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);
  const businessRef = useRef<HTMLDivElement>(null);
  const [user, setUser] = useState<{ name: string; role: string } | null>(null);
  const location = useLocation();
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    if (token) {
      apiService.getCurrentUser().then(me => {
        setUser({ name: me.username, role: me.role });
      }).catch(() => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      });
    }
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMegaOpen(false);
    setBusinessOpen(false);
  }, [location]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
      if (businessRef.current && !businessRef.current.contains(e.target as Node)) setBusinessOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    try {
      await apiService.logout();
      setUser(null);
      setAdminOpen(false);
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-teal-500/95 backdrop-blur-md py-3 border-b border-teal-400/30 shadow-lg'
          : 'bg-teal-500 py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img src="/assets/PV-logo.jpeg" alt="Pranayuv Logo"
              className="w-10 h-10 object-contain rounded-lg shadow-sm group-hover:scale-110 transition-transform"
              onError={(e) => { e.currentTarget.src = 'https://ui-avatars.com/api/?name=P&background=2563eb&color=fff'; }}
            />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-none">Pranayuv</h1>
              <p className="text-[10px] text-teal-100 font-bold uppercase tracking-widest mt-1">Innovation Center</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1">
            {(['/', '/about', '/services'] as const).map((path) => {
              const names: Record<string, string> = { '/': 'Home', '/about': 'About', '/services': 'Services' };
              return (
                <Link key={path} to={path} className={`text-sm font-semibold px-4 py-2 rounded-xl transition-all uppercase tracking-wider ${
                  isActive(path) ? 'text-white bg-teal-600' : 'text-teal-50 hover:text-white hover:bg-teal-600/50'
                }`}>
                  {names[path]}
                </Link>
              );
            })}

            {/* Products Mega Menu */}
            <div className="relative" ref={megaRef}>
              <button onMouseEnter={() => setMegaOpen(true)} onClick={() => setMegaOpen(!megaOpen)}
                className={`flex items-center gap-1 text-sm font-semibold px-4 py-2 rounded-xl transition-all uppercase tracking-wider ${
                  isActive('/products') || megaOpen ? 'text-white bg-teal-600' : 'text-teal-50 hover:text-white hover:bg-teal-600/50'
                }`}>
                Products
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
              </button>
              {megaOpen && (
                <div onMouseLeave={() => setMegaOpen(false)}>
                  <MegaMenu onClose={() => setMegaOpen(false)} />
                </div>
              )}
            </div>

            {/* Business Dropdown */}
            <div className="relative" ref={businessRef}>
              <button onMouseEnter={() => setBusinessOpen(true)} onClick={() => setBusinessOpen(!businessOpen)}
                className={`flex items-center gap-1 text-sm font-semibold px-4 py-2 rounded-xl transition-all uppercase tracking-wider ${
                  businessOpen ? 'text-white bg-teal-600' : 'text-teal-50 hover:text-white hover:bg-teal-600/50'
                }`}>
                Business
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${businessOpen ? 'rotate-180' : ''}`} />
              </button>
              {businessOpen && (
                <div onMouseLeave={() => setBusinessOpen(false)} className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50">
                  <Link to="/become-a-dealer" onClick={() => setBusinessOpen(false)} className="flex items-center gap-3 px-5 py-3.5 hover:bg-teal-50 transition-colors group">
                    <div>
                      <p className="text-sm font-bold text-slate-800 group-hover:text-teal-500">Become a Dealer</p>
                      <p className="text-xs text-slate-400">Join our network</p>
                    </div>
                  </Link>
                  <Link to="/partner-with-us" onClick={() => setBusinessOpen(false)} className="flex items-center gap-3 px-5 py-3.5 hover:bg-teal-50 transition-colors group">
                    <div>
                      <p className="text-sm font-bold text-slate-800 group-hover:text-teal-500">Partner With Us</p>
                      <p className="text-xs text-slate-400">Explore collaboration</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {['/career', '/contact'].map((path) => {
              const names: Record<string, string> = { '/career': 'Career', '/contact': 'Contact' };
              return (
                <Link key={path} to={path} className={`text-sm font-semibold px-4 py-2 rounded-xl transition-all uppercase tracking-wider ${
                  isActive(path) ? 'text-white bg-teal-600' : 'text-teal-50 hover:text-white hover:bg-teal-600/50'
                }`}>
                  {names[path]}
                </Link>
              );
            })}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center gap-3">
                {user.role === 'ROLE_ADMIN' && (
                  <button onClick={() => setAdminOpen(true)} className="p-2.5 bg-teal-600 text-white hover:bg-teal-700 rounded-xl transition-all" title="Admin Panel">
                    <Settings className="w-5 h-5" />
                  </button>
                )}
                <div className="flex items-center gap-3 px-4 py-2 bg-white/10 border border-white/20 rounded-2xl">
                  <div className="w-8 h-8 bg-white/20 text-white rounded-full flex items-center justify-center">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-white">{user.name}</span>
                  <button onClick={handleLogout} className="ml-2 p-1 text-teal-100 hover:text-white transition-colors" title="Logout">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button onClick={() => setAuthOpen(true)} className="bg-white hover:bg-teal-50 text-teal-600 text-sm font-black px-6 py-3 rounded-2xl transition-all shadow-xl flex items-center gap-2 group hover:-translate-y-0.5">
                SIGN UP <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white hover:bg-teal-600 rounded-xl transition-colors">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-teal-500 border-t border-teal-400 p-6 shadow-2xl">
            <div className="flex flex-col space-y-2">
              {[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }, { name: 'Services', path: '/services' }].map(link => (
                <Link key={link.name} to={link.path} className={`text-lg font-bold py-3 px-4 rounded-xl transition-all ${isActive(link.path) ? 'text-white bg-teal-600' : 'text-teal-50 hover:text-white hover:bg-teal-600/50'}`}>
                  {link.name}
                </Link>
              ))}

              <div>
                <button onClick={() => setMobileCatOpen(!mobileCatOpen)}
                  className={`w-full flex items-center justify-between text-lg font-bold py-3 px-4 rounded-xl transition-all ${isActive('/products') ? 'text-white bg-teal-600' : 'text-teal-50 hover:text-white hover:bg-teal-600/50'}`}>
                  Products
                  <ChevronDown className={`w-5 h-5 transition-transform ${mobileCatOpen ? 'rotate-180' : ''}`} />
                </button>
                {mobileCatOpen && (
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-teal-400 pl-4">
                    <Link to="/products" className="block py-2 text-sm font-bold text-white" onClick={() => setIsOpen(false)}>View All Products</Link>
                    {PRODUCT_CATEGORIES.map(cat => (
                      <Link key={cat.name} to={`/products?category=${encodeURIComponent(cat.name)}`} className="block py-2 text-sm font-semibold text-teal-100 hover:text-white" onClick={() => setIsOpen(false)}>
                        {cat.icon} {cat.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link to="/become-a-dealer" className="text-lg font-bold py-3 px-4 rounded-xl text-teal-50 hover:text-white hover:bg-teal-600/50" onClick={() => setIsOpen(false)}>Become a Dealer</Link>
              <Link to="/partner-with-us" className="text-lg font-bold py-3 px-4 rounded-xl text-teal-50 hover:text-white hover:bg-teal-600/50" onClick={() => setIsOpen(false)}>Partner With Us</Link>

              {[{ name: 'Career', path: '/career' }, { name: 'Contact', path: '/contact' }].map(link => (
                <Link key={link.name} to={link.path} className={`text-lg font-bold py-3 px-4 rounded-xl transition-all ${isActive(link.path) ? 'text-white bg-teal-600' : 'text-teal-50 hover:text-white hover:bg-teal-600/50'}`}>
                  {link.name}
                </Link>
              ))}

              {!user ? (
                <div className="pt-4">
                  <button onClick={() => { setAuthOpen(true); setIsOpen(false); }} className="w-full py-4 text-center font-bold text-teal-600 bg-white rounded-2xl hover:bg-teal-50 transition-all">
                    Sign Up
                  </button>
                </div>
              ) : (
                <div className="pt-4 flex flex-col gap-3">
                  {user.role === 'ROLE_ADMIN' && (
                    <button onClick={() => { setAdminOpen(true); setIsOpen(false); }} className="w-full py-4 text-center font-bold text-white bg-teal-600 rounded-2xl hover:bg-teal-700 transition-all">Admin Dashboard</button>
                  )}
                  <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full py-4 text-center font-bold text-white bg-slate-900 rounded-2xl hover:bg-slate-800 transition-all">Logout</button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} onSuccess={(role, name) => setUser({ role, name })} />
      <AdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </>
  );
};

export default Navbar;