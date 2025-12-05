'use client';

import { Gauge, Droplets, Wrench, MapPin } from 'lucide-react';

export default function CarDashboard() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 max-w-6xl mx-auto">
      {/* Fuel */}
      <div className="bg-gray-800/80 backdrop-blur rounded-xl p-6 flex flex-col items-center border border-gray-700 hover:border-blue-500 transition-all">
        <Droplets className="w-10 h-10 text-blue-400 mb-3" />
        <p className="text-gray-400 text-sm mb-1">Fuel Level</p>
        <p className="text-3xl font-bold text-white">65%</p>
      </div>

      {/* Tire Pressure */}
      <div className="bg-gray-800/80 backdrop-blur rounded-xl p-6 flex flex-col items-center border border-gray-700 hover:border-green-500 transition-all">
        <Gauge className="w-10 h-10 text-green-400 mb-3" />
        <p className="text-gray-400 text-sm mb-1">Tire Pressure</p>
        <p className="text-xl font-bold text-green-400">Normal</p>
      </div>

      {/* Service */}
      <div className="bg-gray-800/80 backdrop-blur rounded-xl p-6 flex flex-col items-center border border-gray-700 hover:border-yellow-500 transition-all">
        <Wrench className="w-10 h-10 text-yellow-400 mb-3" />
        <p className="text-gray-400 text-sm mb-1">Next Service</p>
        <p className="text-xl font-bold text-white">2 Weeks</p>
      </div>

      {/* Location */}
      <div className="bg-gray-800/80 backdrop-blur rounded-xl p-6 flex flex-col items-center border border-gray-700 hover:border-red-500 transition-all">
        <MapPin className="w-10 h-10 text-red-400 mb-3" />
        <p className="text-gray-400 text-sm mb-1">Location</p>
        <p className="text-xl font-bold text-white">Mumbai</p>
      </div>
    </div>
  );
}
