'use client';

import React, { useState } from 'react';
import { Search, MapPin, Home as HomeIcon, Building, DollarSign, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  onSearch: (filters: {
    purpose: string;
    area: string;
    propertyType: string;
    maxPrice: number;
  }) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'rent' | 'commercial' | 'plot'>('buy');
  const [selectedArea, setSelectedArea] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(100000000);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      purpose: activeTab,
      area: selectedArea,
      propertyType: selectedType,
      maxPrice: Number(maxPrice),
    });
  };

  return (
    <section id="hero" className="relative bg-slate-950 text-white overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30 transform scale-105 transition-transform duration-10000 ease-out"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85')`,
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-950/80 via-slate-950/90 to-slate-950" />

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-slate-900/90 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-lg shadow-amber-500/5">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Bangladesh's Premier Luxury Real Estate Advisory</span>
          </div>
        </div>

        {/* Hero Title */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
            Discover Extraordinary Spaces with{' '}
            <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
              New Diganto
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 font-light max-w-2xl mx-auto">
            আপনার স্বপ্নের ঠিকানা গড়ার নতুন দিগন্ত — Premium penthouses, luxury apartments, and strategic land investments with 100% legal verification.
          </p>
        </div>

        {/* Search Widget */}
        <div className="mt-10 max-w-4xl mx-auto">
          <div className="bg-slate-900/95 backdrop-blur-xl rounded-2xl p-4 sm:p-6 border border-slate-800 shadow-2xl shadow-black/80">
            {/* Tabs */}
            <div className="flex space-x-2 border-b border-slate-800 pb-4 mb-6">
              {[
                { id: 'buy', label: 'Buy Property' },
                { id: 'rent', label: 'Rent Suite' },
                { id: 'commercial', label: 'Commercial' },
                { id: 'plot', label: 'Land Plot' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form Filters */}
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Location Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>Location</span>
                </label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-3 text-slate-200 text-sm font-medium focus:outline-none focus:border-amber-400 transition-colors"
                >
                  <option value="All">All Locations (Dhaka)</option>
                  <option value="Gulshan 2">Gulshan</option>
                  <option value="Banani">Banani</option>
                  <option value="Baridhara Diplomatic Zone">Baridhara</option>
                  <option value="Uttara Model Town Sector 4">Uttara</option>
                  <option value="Purbachal New Town">Purbachal</option>
                  <option value="Kawran Bazar / Motijheel">Kawran Bazar</option>
                </select>
              </div>

              {/* Property Type Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                  <HomeIcon className="w-3.5 h-3.5 text-amber-400" />
                  <span>Property Type</span>
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-3 text-slate-200 text-sm font-medium focus:outline-none focus:border-amber-400 transition-colors"
                >
                  <option value="All">All Property Types</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Commercial">Commercial Space</option>
                  <option value="Plot">Land Plot</option>
                </select>
              </div>

              {/* Max Budget */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                  <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                  <span>Max Budget</span>
                </label>
                <select
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-3 text-slate-200 text-sm font-medium focus:outline-none focus:border-amber-400 transition-colors"
                >
                  <option value={100000000}>Any Price</option>
                  <option value={200000}>Under ৳2 Lakh / Mo</option>
                  <option value={30000000}>Under ৳3.0 Crore</option>
                  <option value={50000000}>Under ৳5.0 Crore</option>
                  <option value={70000000}>Under ৳7.0 Crore</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full h-[46px] rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition-all duration-200 flex items-center justify-center space-x-2 active:scale-[0.98]"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Properties</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Highlights Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-800/80 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">৳500+ Cr</div>
            <div className="text-xs text-slate-400">Property Portfolio</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">100%</div>
            <div className="text-xs text-slate-400">Legal Verification</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">2,500+</div>
            <div className="text-xs text-slate-400">Satisfied Clients</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">Dhaka HQ</div>
            <div className="text-xs text-slate-400">Prime Local Advisory</div>
          </div>
        </div>
      </div>
    </section>
  );
};
