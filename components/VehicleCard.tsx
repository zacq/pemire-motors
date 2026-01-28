import React from 'react';
import { Link } from 'react-router-dom';
import { Vehicle } from '../types';
import { Gauge, Fuel, Calendar, ShieldCheck } from 'lucide-react';
import { CURRENCY } from '../constants';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition duration-300 overflow-hidden border border-gray-100 flex flex-col h-full group">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={vehicle.imageUrl}
          alt={`${vehicle.make} ${vehicle.model}`}
          className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
        />
        {vehicle.verified && (
          <div className="absolute top-3 left-3 bg-green-500/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
            <ShieldCheck size={12} /> VERIFIED
          </div>
        )}
        <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
            {vehicle.status}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-slate-800 line-clamp-1">
            {vehicle.make} {vehicle.model}
          </h3>
        </div>
        <p className="text-blue-600 font-bold text-xl mb-4">
          {CURRENCY} {vehicle.price.toLocaleString()}
        </p>

        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-gray-500 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge size={14} />
            <span>{vehicle.mileage.toLocaleString()} km</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel size={14} />
            <span>{vehicle.fuelType}</span>
          </div>
           <div className="flex items-center gap-1.5">
            <span className="font-semibold">{vehicle.transmission}</span>
          </div>
        </div>

        <Link
          to={`/vehicle/${vehicle.id}`}
          className="mt-auto w-full block text-center bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};
