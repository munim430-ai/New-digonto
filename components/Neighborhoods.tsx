'use client';

import React from 'react';
import { NEIGHBORHOODS } from '../data/properties';
import { MapPin, TrendingUp, Building, ArrowUpRight } from 'lucide-react';

interface NeighborhoodsProps {
  onSelectArea: (area: string) => void;
}

export const Neighborhoods: React.FC<NeighborhoodsProps> = ({ onSelectArea }) => {
  return (
    <section id="neighborhoods" className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-950 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <MapPin className="w-4 h-4 text-amber-400" />
            <span>Prime Real Estate Hubs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Explore Prime Locations with <span className="text-amber-400">New Diganto</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm font-light">
            From the diplomatic luxury of Gulshan to the future smart city of Purbachal — find property in the most sought-after neighborhoods.
          </p>
        </div>

        {/* Neighborhood Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {NEIGHBORHOODS.map((item, idx) => (
            <div
              key={idx}
              onClick={() => onSelectArea(item.name)}
              className="group relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 hover:border-amber-500/60 cursor-pointer shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-end min-h-[360px]"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

              {/* Content Overlay */}
              <div className="relative z-10 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-amber-500/90 text-slate-950 text-xs font-bold shadow-md">
                    {item.availableListings} Listings Available
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-900/80 backdrop-blur-md flex items-center justify-center text-slate-300 group-hover:text-amber-400 group-hover:bg-amber-500/20 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-300 font-light mt-0.5 line-clamp-1">
                    {item.tagline}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span className="flex items-center space-x-1 text-slate-400">
                    <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                    <span>Avg Rate:</span>
                  </span>
                  <span className="text-amber-400 font-bold">{item.avgPricePerSqFt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
