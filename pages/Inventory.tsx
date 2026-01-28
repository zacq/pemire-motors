import React, { useState, useMemo } from 'react';
import { MOCK_VEHICLES, BODY_TYPES } from '../constants';
import { VehicleCard } from '../components/VehicleCard';
import { Filter, Search } from 'lucide-react';

export const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBodyType, setSelectedBodyType] = useState<string>('');
  const [priceRange, setPriceRange] = useState<number>(10000000); // Max default
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredVehicles = useMemo(() => {
    return MOCK_VEHICLES.filter((vehicle) => {
      const matchesSearch =
        vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBody = selectedBodyType ? vehicle.bodyType === selectedBodyType : true;
      const matchesPrice = vehicle.price <= priceRange;

      return matchesSearch && matchesBody && matchesPrice;
    });
  }, [searchTerm, selectedBodyType, priceRange]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
             <h1 className="text-3xl font-bold text-slate-900">Inventory</h1>
             <p className="text-gray-500 mt-1">Found {filteredVehicles.length} vehicles</p>
          </div>

          <div className="flex w-full md:w-auto gap-2">
            <div className="relative flex-grow md:w-64">
              <input
                type="text"
                placeholder="Search make or model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            </div>
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="md:hidden bg-white p-2 rounded-lg border border-gray-200 text-slate-700"
            >
              <Filter size={20} />
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`md:w-64 space-y-6 ${isFilterOpen ? 'block' : 'hidden md:block'}`}>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Filter size={18} /> Filters
              </h3>

              {/* Body Type Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Body Type</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="bodyType"
                      checked={selectedBodyType === ''}
                      onChange={() => setSelectedBodyType('')}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-600">All</span>
                  </label>
                  {BODY_TYPES.map((type) => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="bodyType"
                        checked={selectedBodyType === type}
                        onChange={() => setSelectedBodyType(type)}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-600">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Max Price: <span className="text-blue-600">KES {(priceRange / 1000000).toFixed(1)}M</span>
                </label>
                <input
                  type="range"
                  min="500000"
                  max="10000000"
                  step="100000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>0.5M</span>
                  <span>10M+</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
             {filteredVehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                  ))}
                </div>
             ) : (
               <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-gray-100 border-dashed">
                 <div className="bg-gray-100 p-4 rounded-full mb-4">
                    <Search className="text-gray-400" size={32} />
                 </div>
                 <h3 className="text-lg font-bold text-gray-700">No vehicles found</h3>
                 <p className="text-gray-500">Try adjusting your filters or search term.</p>
                 <button
                    onClick={() => {setSearchTerm(''); setSelectedBodyType(''); setPriceRange(10000000)}}
                    className="mt-4 text-blue-600 font-semibold hover:underline"
                 >
                   Clear all filters
                 </button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};
