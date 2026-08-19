'use client';

import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-1 rounded-xl shadow-md">
                <img
                  src="/logo.png"
                  alt="New Diganto Logo"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight">NEW DIGONTO</span>
                <span className="text-xs ml-2 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                  নতুন দিগন্ত
                </span>
              </div>
            </div>
            <p className="text-slate-400 font-light leading-relaxed max-w-sm">
              New Diganto (A New Horizon, A Fresh Beginning For Life) is Bangladesh's premier real estate advisory firm specializing in verified luxury apartments, penthouses, commercial real estate, and strategic land investments.
            </p>
            <div className="space-y-1.5 text-slate-300 font-medium pt-2">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Level 12, Crystal Palace, Road 140, Gulshan 1, Dhaka 1212</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+880 1711-000111 / +880 2-9880011</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>contact@newdiganto.com</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#hero" className="hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#properties" className="hover:text-amber-400 transition-colors">Featured Properties</a></li>
              <li><a href="#neighborhoods" className="hover:text-amber-400 transition-colors">Prime Locations</a></li>
              <li><a href="#calculator" className="hover:text-amber-400 transition-colors">Home Loan EMI Calculator</a></li>
              <li><a href="#why-us" className="hover:text-amber-400 transition-colors">Why Choose Us</a></li>
            </ul>
          </div>

          {/* Col 3: Property Types */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Categories</h4>
            <ul className="space-y-2">
              <li><span className="hover:text-amber-400 cursor-pointer">Luxury Penthouses</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer">Lakefront Apartments</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer">Purbachal Land Plots</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer">Commercial Office Spaces</span></li>
              <li><span className="hover:text-amber-400 cursor-pointer">Executive Rental Suites</span></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Private Insights</h4>
            <p className="text-slate-400">
              Subscribe for exclusive off-market property listings and Dhaka real estate market reports.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} New Diganto Real Estate Ltd. All Rights Reserved.
          </div>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Legal Title Verification</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
