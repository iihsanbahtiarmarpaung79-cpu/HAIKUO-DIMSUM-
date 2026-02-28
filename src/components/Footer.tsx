import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16 px-4 border-t border-stone-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-red-900 rounded-full flex items-center justify-center text-amber-500 font-serif font-bold text-xl border border-amber-500/30">
              H
            </div>
            <span className="font-serif font-bold text-2xl text-white">HAIKOU</span>
          </div>
          <p className="mb-6 leading-relaxed">
            Authentic dimsum and Chinese cuisine in the heart of Petisah. 
            Experience the taste of tradition.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-red-900 hover:text-white transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-serif font-bold text-lg mb-6">Quick Links</h3>
          <ul className="space-y-3">
            <li><a href="#hero" className="hover:text-amber-500 transition-colors">Home</a></li>
            <li><a href="#menu" className="hover:text-amber-500 transition-colors">Our Menu</a></li>
            <li><a href="#about" className="hover:text-amber-500 transition-colors">About Us</a></li>
            <li><a href="#location" className="hover:text-amber-500 transition-colors">Reservations</a></li>
            <li><Link to="/admin/login" className="hover:text-amber-500 transition-colors">Admin Login</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-serif font-bold text-lg mb-6">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="shrink-0 text-amber-500 mt-1" size={18} />
              <span>Jl. Rotan No. 1 ABC, Petisah Tengah, Kec. Medan Petisah, Kota Medan, Sumut 20111</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="shrink-0 text-amber-500" size={18} />
              <a href="https://wa.me/6281265616818" target="_blank" rel="noopener noreferrer" className="hover:text-amber-500 transition-colors">
                +62 812-6561-6818
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="shrink-0 text-amber-500" size={18} />
              <span>hello@haikoudimsum.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-serif font-bold text-lg mb-6">Newsletter</h3>
          <p className="mb-4 text-sm">Subscribe to get special offers and updates.</p>
          <form className="flex flex-col gap-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-stone-800 border border-stone-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500"
            />
            <button className="bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold py-3 rounded-lg transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-800 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Haikou Dimsum Petisah. All rights reserved.</p>
      </div>
    </footer>
  );
}
