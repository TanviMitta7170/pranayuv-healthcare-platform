import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Instagram, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '919676448550';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6 group">
              <img
                src="/assets/PV-logo.jpeg"
                alt="Pranayuv"
                className="w-10 h-10 object-contain rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.3)] group-hover:scale-110 transition-transform"
                onError={(e) => { e.currentTarget.src = 'https://ui-avatars.com/api/?name=P&background=2563eb&color=fff'; }}
              />
              <h2 className="text-2xl font-bold tracking-tight text-white underline underline-offset-4 decoration-teal-500">Pranayuv</h2>
            </Link>
            <p className="text-sm leading-relaxed mb-8">
              Empowering lives through world-class innovation in healthcare technology. Leading the way in IoT and AI-driven diagnostics.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/pranayuv-technologies/posts/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/team_pranayuv/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Company</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-teal-400 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-teal-400 transition-colors">Services</Link></li>
              <li><Link to="/products" className="hover:text-teal-400 transition-colors">Products</Link></li>
              <li><Link to="/career" className="hover:text-teal-400 transition-colors">Careers</Link></li>
              <li><Link to="/become-a-dealer" className="hover:text-teal-400 transition-colors">Become a Dealer</Link></li>
              <li><Link to="/partner-with-us" className="hover:text-teal-400 transition-colors">Partner With Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-6">Resources</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/contact" className="hover:text-teal-400 transition-colors">Support Center</Link></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-teal-400 transition-colors">Documentation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <a href="mailto:sales@pranayuv.com" className="hover:text-teal-400 transition-colors">sales@pranayuv.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-400 flex-shrink-0" />
                <a href="tel:+919676448550" className="hover:text-teal-400 transition-colors">+91 9676448550</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors">WhatsApp Us</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-400 flex-shrink-0 mt-1" />
                <span>Pranayuv Technologies, Room 220, EEE Dept, VR SIDDHARTHA ENGINEERING COLLEGE, KANURU, VIJAYAWADA 520007</span>
              </li>
            </ul>
            <Link to="/contact" className="mt-6 inline-block px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-bold transition-all text-sm">
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          <p className="font-medium uppercase tracking-widest">© 2024-2026 Pranayuv Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;