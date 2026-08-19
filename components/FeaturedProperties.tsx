'use client';

import React, { useState } from 'react';
import { Property } from '../data/properties';
import { Heart, MapPin, Bed, Bath, Square, Car, ShieldCheck, Phone, MessageSquare, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface FeaturedPropertiesProps {
  properties: Property[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

export const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
  properties,
  favorites,
  onToggleFavorite,
  onSelectProperty,
}) => {
  const [filterType, setFilterType] = useState<string>('All');

  const filtered = properties.filter((p) => {
    if (filterType === 'All') return true;
    return p.propertyType.toLowerCase() === filterType.toLowerCase();
  });

  return (
    <section id="properties" className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Curated Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Featured Properties by <span className="text-amber-400">New Diganto</span>
            </h2>
            <p className="mt-2 text-slate-400 text-sm max-w-xl font-light">
              Explore handpicked penthouses, lakeside apartments, and commercial spaces with verified titles and luxury amenities.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {['All', 'Penthouse', 'Apartment', 'Villa', 'Plot', 'Commercial'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  filterType === type
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Property Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-slate-950/50 rounded-2xl border border-slate-800">
            <p className="text-slate-400 font-medium text-lg">No properties found matching your selection.</p>
            <button
              onClick={() => setFilterType('All')}
              className="mt-4 px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-lg text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((property) => {
              const isFav = favorites.includes(property.id);

              return (
                <div
                  key={property.id}
                  className="group bg-slate-950 rounded-2xl overflow-hidden border border-slate-800/80 hover:border-amber-500/50 shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                      {property.featured && (
                        <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-bold text-xs shadow-md">
                          Featured
                        </span>
                      )}
                      {property.verified && (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/90 text-white font-semibold text-xs backdrop-blur-md flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Verified</span>
                        </span>
                      )}
                      {property.isNew && (
                        <span className="px-3 py-1 rounded-full bg-blue-600 text-white font-semibold text-xs shadow-md">
                          New Launch
                        </span>
                      )}
                    </div>

                    {/* Heart Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(property.id);
                      }}
                      className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 ${
                        isFav
                          ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40'
                          : 'bg-slate-900/70 text-slate-300 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`} />
                    </button>

                    {/* Price Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <div className="px-3 py-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/80">
                        <span className="text-lg font-black text-amber-400">{property.formattedPrice}</span>
                      </div>
                      <span className="text-xs uppercase tracking-wider font-semibold text-slate-300 px-2.5 py-1 bg-slate-950/80 rounded-lg backdrop-blur-sm border border-slate-800">
                        For {property.purpose}
                      </span>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      {/* Location */}
                      <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-medium mb-1.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{property.location.address}</span>
                      </div>

                      {/* Title */}
                      <h3 
                        onClick={() => onSelectProperty(property)}
                        className="text-xl font-bold text-slate-100 hover:text-amber-400 cursor-pointer transition-colors line-clamp-1"
                      >
                        {property.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-light mt-1 line-clamp-2">
                        {property.tagline}
                      </p>
                    </div>

                    {/* Key Specs Bar */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-800/80 text-slate-300 text-xs font-medium">
                      {property.features.bedrooms > 0 && (
                        <div className="flex items-center space-x-1.5">
                          <Bed className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>{property.features.bedrooms} Beds</span>
                        </div>
                      )}
                      {property.features.bathrooms > 0 && (
                        <div className="flex items-center space-x-1.5">
                          <Bath className="w-4 h-4 text-amber-400 shrink-0" />
                          <span>{property.features.bathrooms} Baths</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1.5 col-span-1">
                        <Square className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>{property.features.areaSqFt.toLocaleString()} sq.ft</span>
                      </div>
                    </div>

                    {/* Agent & CTA */}
                    <div className="pt-2 flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <img
                          src={property.agent.avatar}
                          alt={property.agent.name}
                          className="w-9 h-9 rounded-full object-cover ring-2 ring-amber-500/30"
                        />
                        <div>
                          <div className="text-xs font-semibold text-slate-200">{property.agent.name}</div>
                          <div className="text-[10px] text-slate-400">{property.agent.title}</div>
                        </div>
                      </div>

                      <button
                        onClick={() => onSelectProperty(property)}
                        className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-200 text-xs font-semibold transition-all duration-200 flex items-center space-x-1 group/btn"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
