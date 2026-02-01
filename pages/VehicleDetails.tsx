import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_VEHICLES, CURRENCY, CONTACT_INFO } from '../constants';
import { ChevronLeft, CheckCircle, Calendar, Gauge, Fuel, Users, Settings, Info, Phone, Share2 } from 'lucide-react';

export const VehicleDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const vehicle = MOCK_VEHICLES.find((v) => v.id === id);
  const [activeImage, setActiveImage] = useState(0);

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col">
        <h2 className="text-2xl font-bold mb-4">Vehicle Not Found</h2>
        <Link to="/inventory" className="text-blue-600 hover:underline">Back to Inventory</Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20 md:pb-8">
      {/* Breadcrumb / Back */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Link to="/inventory" className="flex items-center text-gray-500 hover:text-slate-900 transition">
            <ChevronLeft size={20} /> <span className="ml-1 font-medium">Back to Inventory</span>
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content (Images + Desc) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Gallery */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="aspect-video bg-gray-200 relative">
                <img
                  src={vehicle.gallery[activeImage] || vehicle.imageUrl}
                  alt={vehicle.model}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs">
                  {activeImage + 1} / {vehicle.gallery.length}
                </div>
              </div>
              <div className="flex p-4 gap-4 overflow-x-auto">
                {vehicle.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition ${activeImage === idx ? 'border-blue-500 ring-2 ring-blue-100' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Overview & Features */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <div className="flex flex-wrap gap-2 mb-6">
                {vehicle.verified && (
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <CheckCircle size={16} /> Verified By Pemire
                  </span>
                )}
                <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
                  {vehicle.status}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mb-4">Vehicle Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="flex flex-col gap-1">
                  <span className="text-gray-400 text-xs uppercase font-bold tracking-wider">Year</span>
                  <div className="flex items-center gap-2 text-slate-800 font-semibold">
                    <Calendar size={18} className="text-blue-500" /> {vehicle.year}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-gray-400 text-xs uppercase font-bold tracking-wider">Mileage</span>
                  <div className="flex items-center gap-2 text-slate-800 font-semibold">
                    <Gauge size={18} className="text-blue-500" /> {vehicle.mileage.toLocaleString()} km
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-gray-400 text-xs uppercase font-bold tracking-wider">Fuel</span>
                  <div className="flex items-center gap-2 text-slate-800 font-semibold">
                    <Fuel size={18} className="text-blue-500" /> {vehicle.fuelType}
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-gray-400 text-xs uppercase font-bold tracking-wider">Transmission</span>
                  <div className="flex items-center gap-2 text-slate-800 font-semibold">
                    <Settings size={18} className="text-blue-500" /> {vehicle.transmission}
                  </div>
                </div>
              </div>

              <hr className="border-gray-100 mb-8" />

              <h3 className="text-xl font-bold text-slate-900 mb-4">Description</h3>
              <p className="text-gray-600 leading-relaxed mb-8">
                {vehicle.description}
              </p>

              <h3 className="text-xl font-bold text-slate-900 mb-4">Key Features</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {vehicle.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle size={16} className="text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar / Actions */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                {vehicle.make} {vehicle.model}
              </h1>
              <p className="text-gray-500 mb-6">{vehicle.year} • {vehicle.bodyType}</p>

              <div className="mb-8">
                <p className="text-sm text-gray-400 mb-1">Total Price</p>
                <p className="text-4xl font-bold text-blue-600">
                  {CURRENCY} {vehicle.price.toLocaleString()}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`https://wa.me/${CONTACT_INFO.phones[0].replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-200 transition flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  Chat on WhatsApp
                </a>
                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2">
                  <Info size={20} />
                  Request Callback
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                <button className="text-gray-500 hover:text-slate-900 text-sm font-medium flex items-center justify-center gap-2 mx-auto">
                  <Share2 size={16} /> Share this vehicle
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:hidden z-40 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <a
          href={`https://wa.me/${CONTACT_INFO.phones[0].replace(/[^0-9]/g, '')}`}
          className="flex-1 bg-green-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <Phone size={18} /> WhatsApp
        </a>
        <a
          href={`tel:${CONTACT_INFO.phones[0].replace(/[^0-9]/g, '')}`}
          className="flex-1 bg-slate-900 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2"
        >
          Call Now
        </a>
      </div>
    </div>
  );
};
