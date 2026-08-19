'use client';

import React, { useState } from 'react';
import { Search, Heart, Phone, Menu, X, Building2, MapPin, Calculator, Sparkles } from 'lucide-react';

interface NavbarProps {
  favoritesCount: number;
  onOpenFavorites: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  favoritesCount,
  onOpenFavorites,
  onScrollToSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onScrollToSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-22">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group py-2"
            onClick={() => handleNavClick('hero')}
          >
            <div className="relative overflow-hidden rounded-xl bg-white p-1 shadow-md shadow-amber-500/10 group-hover:scale-105 transition-transform duration-300">
              <img
                src="/logo.png"
                alt="New Diganto Logo"
                className="h-12 w-auto object-contain"
              />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-amber-300 bg-clip-text text-transparent">
                  NEW DIGONTO
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-medium">
                  নতুন দিগন্ত
                </span>
              </div>
              <p className="text-[10px] text-amber-400/90 tracking-wider font-light uppercase">
                A New Horizon, A Fresh Beginning For Life
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <button
              onClick={() => handleNavClick('hero')}
              className="hover:text-amber-400 transition-colors duration-200"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('properties')}
              className="hover:text-amber-400 transition-colors duration-200"
            >
              Featured Properties
            </button>
            <button
              onClick={() => handleNavClick('neighborhoods')}
              className="hover:text-amber-400 transition-colors duration-200"
            >
              Prime Locations
            </button>
            <button
              onClick={() => handleNavClick('calculator')}
              className="hover:text-amber-400 transition-colors duration-200 flex items-center space-x-1"
            >
              <Calculator className="w-4 h-4 text-amber-400" />
              <span>EMI Calculator</span>
            </button>
            <button
              onClick={() => handleNavClick('why-us')}
              className="hover:text-amber-400 transition-colors duration-200"
            >
              Why Choose Us
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Favorites Toggle */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-700/60 transition-all duration-200"
              title="View Saved Favorites"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-950 font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* List Property CTA */}
            <button
              onClick={() => handleNavClick('seller-cta')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold text-sm shadow-md shadow-amber-500/10 hover:shadow-amber-500/25 transition-all duration-200 flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>List Your Property</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={onOpenFavorites}
              className="relative p-2 rounded-lg bg-slate-800 text-slate-300 border border-slate-700"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 font-bold text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-6 space-y-4">
          <div className="flex flex-col space-y-3 font-medium text-slate-200">
            <button
              onClick={() => handleNavClick('hero')}
              className="text-left py-2 hover:text-amber-400 border-b border-slate-800"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('properties')}
              className="text-left py-2 hover:text-amber-400 border-b border-slate-800"
            >
              Featured Properties
            </button>
            <button
              onClick={() => handleNavClick('neighborhoods')}
              className="text-left py-2 hover:text-amber-400 border-b border-slate-800"
            >
              Prime Locations
            </button>
            <button
              onClick={() => handleNavClick('calculator')}
              className="text-left py-2 hover:text-amber-400 border-b border-slate-800 flex items-center space-x-2"
            >
              <Calculator className="w-4 h-4 text-amber-400" />
              <span>EMI Calculator</span>
            </button>
            <button
              onClick={() => handleNavClick('why-us')}
              className="text-left py-2 hover:text-amber-400 border-b border-slate-800"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => handleNavClick('seller-cta')}
              className="mt-2 w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-center"
            >
              List Your Property
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
