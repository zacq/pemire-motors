import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Shield, Award, PenTool as Tool, Search } from 'lucide-react';
import { MOCK_VEHICLES, CONTACT_INFO } from '../constants';
import { VehicleCard } from '../components/VehicleCard';

// PERMIRE MOTORS: Add your hero image URLs here
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1503376763036-066120622c74?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
];

export const Home: React.FC = () => {
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const featuredVehicles = MOCK_VEHICLES.slice(0, 3);

  // Auto-rotate hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-slate-900 flex items-center justify-center overflow-hidden">
        {/* Carousel Background */}
        <div className="absolute inset-0 z-0">
          {HERO_IMAGES.map((imgUrl, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentHeroIndex ? 'opacity-100' : 'opacity-0'
                }`}
            >
              <img
                src={imgUrl}
                alt={`Hero Slide ${index + 1}`}
                className="w-full h-full object-cover opacity-40"
              />
            </div>
          ))}
          {/* Static Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-600/20 text-blue-300 border border-blue-500/30 text-sm font-medium mb-6 backdrop-blur-sm">
            #1 Trusted Dealer in Mombasa
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Drive Your Dream <br /> With Confidence
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Pemire Motors offers a premium selection of verified used and new vehicles.
            Experience transparency, quality, and unmatched service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${CONTACT_INFO.phones[0].replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-lg shadow-blue-900/50"
            >
              Chat on WhatsApp
            </a>
            <Link
              to="/inventory"
              className="bg-white hover:bg-gray-100 text-slate-900 px-8 py-4 rounded-lg font-bold text-lg transition flex items-center justify-center gap-2"
            >
              Browse Inventory <ChevronRight size={20} />
            </Link>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentHeroIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${index === currentHeroIndex ? 'bg-blue-500 w-8' : 'bg-gray-500/50 w-2 hover:bg-gray-400'
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Shield size={32} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Verified Quality</h3>
                <p className="text-gray-500 text-sm">Every car undergoes a 150-point inspection.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Tool size={32} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Service History</h3>
                <p className="text-gray-500 text-sm">Transparent maintenance records provided.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Award size={32} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Best Price Guarantee</h3>
                <p className="text-gray-500 text-sm">Competitive pricing with no hidden fees.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Inventory */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Vehicles</h2>
              <p className="text-gray-500">Hand-picked selections just for you</p>
            </div>
            <Link to="/inventory" className="hidden md:flex items-center text-blue-600 font-semibold hover:text-blue-700 transition">
              View All <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link to="/inventory" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition">
              View All Inventory <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};