
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, LogOut, Settings, User as UserIcon } from 'lucide-react';
import AuthModal from './AuthModal';
import AdminPanel from './AdminPanel';
import { apiService } from '../services/apiService';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [user, setUser] = useState<{name: string, role: string} | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load current user from token on mount
  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    if (token) {
      apiService.getCurrentUser().then(me => {
        setUser({ name: me.username, role: me.role });
      }).catch(() => {
        // token invalid or expired
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
      });
    }
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleLogout = async () => {
    try {
      await apiService.logout();
      setUser(null);
      setAdminOpen(false);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Blog', path: '/blog' },
    { name: 'Career', path: '/career' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-white/80 backdrop-blur-md py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo with Fallback */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img 
              src="/assets/PV-logo.png" 
              alt="Pranayuv Logo" 
              className="w-10 h-10 object-contain rounded-lg shadow-sm group-hover:scale-110 transition-transform"
              onError={(e) => {
                e.currentTarget.src = 'https://ui-avatars.com/api/?name=P&background=2563eb&color=fff';
              }}
            />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 leading-none">Pranayuv</h1>
              <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mt-1">Innovation Center</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-semibold px-4 py-2 rounded-xl transition-all uppercase tracking-wider ${
                  isActive(link.path)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Buttons / Auth State */}
          <div className="hidden lg:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center gap-3">
                {user.role === 'ADMIN' && (
                  <button 
                    onClick={() => setAdminOpen(true)} 
                    className="p-2.5 bg-slate-100 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                    title="Admin Panel"
                  >
                    <Settings className="w-5 h-5" />
                  </button>
                )}
                <div className="flex items-center gap-3 px-4 py-2 bg-white border border-slate-200 rounded-2xl shadow-sm">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    <UserIcon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{user.name}</span>
                  <button 
                    onClick={handleLogout} 
                    className="ml-2 p-1 text-slate-400 hover:text-red-500 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => setAuthOpen(true)}
                  className="text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors px-4"
                >
                  Login
                </button>
                <button 
                  onClick={() => setAuthOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-black px-6 py-3 rounded-2xl transition-all shadow-xl shadow-blue-600/20 flex items-center gap-2 group hover:-translate-y-0.5"
                >
                  SIGN UP
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t p-6 shadow-2xl animate-in fade-in slide-in-from-top-4">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className={`text-lg font-bold py-3 px-4 rounded-xl transition-all ${
                    isActive(link.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-slate-700 hover:text-blue-600 hover:bg-blue-50/50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {!user ? (
                <div className="pt-4 flex flex-col gap-3">
                  <button 
                    onClick={() => { setAuthOpen(true); setIsOpen(false); }}
                    className="w-full py-4 text-center font-bold text-slate-700 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-all"
                  >
                    Login
                  </button>
                  <button 
                    onClick={() => { setAuthOpen(true); setIsOpen(false); }}
                    className="w-full py-4 text-center font-bold text-white bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all"
                  >
                    Sign Up
                  </button>
                </div>
              ) : (
                <div className="pt-4 flex flex-col gap-3">
                  {user.role === 'ADMIN' && (
                    <button 
                      onClick={() => { setAdminOpen(true); setIsOpen(false); }}
                      className="w-full py-4 text-center font-bold text-blue-600 bg-blue-50 rounded-2xl hover:bg-blue-100 transition-all"
                    >
                      Admin Dashboard
                    </button>
                  )}
                  <button 
                    onClick={() => { handleLogout(); setIsOpen(false); }}
                    className="w-full py-4 text-center font-bold text-white bg-slate-900 rounded-2xl hover:bg-slate-800 transition-all"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Modals */}
      <AuthModal 
        isOpen={authOpen} 
        onClose={() => setAuthOpen(false)} 
        onSuccess={(role, name) => setUser({ role, name })}
      />
      <AdminPanel 
        isOpen={adminOpen} 
        onClose={() => setAdminOpen(false)} 
      />
    </>
  );
};

export default Navbar;
