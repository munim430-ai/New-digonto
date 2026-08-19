'use client';

import React from 'react';
import { ShieldCheck, Award, FileCheck2, UserCheck, Lock, Headphones, Building2 } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-amber-400" />,
      title: '100% Legal Title Verification',
      description: 'Every property listed on New Diganto undergoes rigorous title search, RAJUK clearance, and deed authenticity verification by legal experts.',
    },
    {
      icon: <Award className="w-8 h-8 text-amber-400" />,
      title: 'Boutique Advisory & Privacy',
      description: 'We represent high-net-worth buyers, diplomats, and corporate clients with complete confidentiality and dedicated luxury advisors.',
    },
    {
      icon: <FileCheck2 className="w-8 h-8 text-amber-400" />,
      title: 'Transparent Pricing Guarantee',
      description: 'Direct developer and owner pricing with zero hidden commission markups or surprise closing expenses.',
    },
    {
      icon: <UserCheck className="w-8 h-8 text-amber-400" />,
      title: 'End-to-End Banking Assistance',
      description: 'Fast-track home loan processing with top national and international banks at preferential interest rates.',
    },
  ];

  return (
    <section id="why-us" className="py-16 md:py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Building2 className="w-4 h-4 text-amber-400" />
            <span>The New Diganto Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Why Discerning Clients Trust <span className="text-amber-400">New Diganto</span>
          </h2>
          <p className="mt-2 text-slate-400 text-sm font-light">
            Building trust and defining new horizons in Bangladesh real estate through integrity, legal clarity, and design excellence.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-2 group-hover:text-amber-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
