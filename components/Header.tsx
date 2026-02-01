import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Mail, Car, Facebook, Twitter, Instagram } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const location = useLocation();
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      // Hide header when scrolling starts
      if (isVisible) setIsVisible(false);

      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // Show header after scrolling stops (200ms delay)
      scrollTimeoutRef.current = setTimeout(() => {
        setIsVisible(true);
      }, 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [isVisible]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'CAR FOR SALE', path: '/inventory' },
    { name: 'CAR ACCESSORIES', path: '/accessories' },
    { name: 'CAR TRACKING', path: '/tracking' },
    { name: 'BLOGS', path: '/blogs' },
    { name: 'INSURANCE', path: '/insurance' },
    { name: 'ABOUT US', path: '/about' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`sticky top-0 z-50 shadow-md transition-transform duration-300 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
    >
      {/* Top Contact Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap items-center justify-between text-sm">
            {/* Left: Locations and Contact */}
            <div className="flex flex-wrap items-center gap-4 md:gap-8">
              {/* Nairobi Location */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 text-gray-700">
                  <MapPin size={16} className="text-red-500" />
                  <span className="text-xs font-semibold">{CONTACT_INFO.locations[0].address}</span>
                </div>
                <div className="flex items-center gap-3">
                  {CONTACT_INFO.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
                      <Phone size={14} className="text-red-500" />
                      <span className="text-xs">{phone}</span>
                    </a>
                  ))}
                  <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-1 text-gray-700 hover:text-blue-600">
                    <Mail size={14} className="text-red-500" />
                    <span className="text-xs">{CONTACT_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Social Media and Login */}
            <div className="flex items-center gap-3 md:gap-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-600">
                <Facebook size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-blue-400">
                <Twitter size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-pink-600">
                <Instagram size={18} />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="text-gray-600 hover:text-gray-900">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
              <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-1.5 rounded text-xs md:text-sm font-medium transition">
                Login
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-indigo-700 text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 py-4 text-xl md:text-2xl font-bold tracking-tight">
              <Car className="text-white" size={28} />
              <span>PEMIRE<span className="text-blue-300">MOTORS</span></span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-5 text-sm font-medium transition-colors hover:bg-indigo-800 ${isActive(link.path) ? 'bg-indigo-800 border-b-2 border-white' : ''
                    }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-white hover:text-blue-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-indigo-800 border-t border-indigo-600">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3 text-sm font-medium border-b border-indigo-700 hover:bg-indigo-900 ${isActive(link.path) ? 'bg-indigo-900 text-blue-300' : 'text-white'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
