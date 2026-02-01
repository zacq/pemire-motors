import React from 'react';
import { Facebook, Instagram, Twitter, Github, MapPin, Phone, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-gray-400 pt-12 pb-6 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">Pemire Motors</h3>
            <p className="text-sm leading-relaxed mb-4">
              Your trusted partner for high-quality imported and locally used vehicles in Kenya.
              We ensure transparency, quality, and peace of mind with every sale.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition"><Twitter size={20} /></a>
              <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer" className="hover:text-white transition"><Github size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#/" className="hover:text-blue-500 transition">Home</a></li>
              <li><a href="#/inventory" className="hover:text-blue-500 transition">Browse Inventory</a></li>
              <li><a href="#/admin" className="hover:text-blue-500 transition">Admin Portal</a></li>
              <li><a href="#" className="hover:text-blue-500 transition">Financing Options</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.locations[0].address}</span>
              </li>
              {CONTACT_INFO.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-3">
                  <Phone size={18} className="text-blue-500 shrink-0" />
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-white transition">{phone}</a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Pemire Motors. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
