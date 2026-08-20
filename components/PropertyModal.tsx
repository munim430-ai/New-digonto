'use client';

import React, { useState } from 'react';
import { Property } from '../data/properties';
import { X, MapPin, Bed, Bath, Square, Car, Calendar, ShieldCheck, CheckCircle2, Phone, MessageSquare, Heart, Share2, Sparkles, Send } from 'lucide-react';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  onClose,
  isFavorite,
  onToggleFavorite,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [tourName, setTourName] = useState('');
  const [tourPhone, setTourPhone] = useState('');
  const [tourDate, setTourDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!property) return null;

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setTourName('');
      setTourPhone('');
      setTourDate('');
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8 text-white max-h-[90vh] flex flex-col">
        {/* Top Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800 bg-slate-950/60 sticky top-0 z-20">
          <div>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-medium text-xs">
                {property.propertyType}
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                ID: {property.id}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1 line-clamp-1">
              {property.title}
            </h2>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onToggleFavorite(property.id)}
              className={`p-2.5 rounded-full border transition-all ${
                isFavorite
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-slate-800 text-slate-400 hover:text-white border border-slate-700 hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* Main Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
              <img
                src={property.images[activeImageIndex]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-xs text-slate-300 border border-slate-800 font-mono">
                {activeImageIndex + 1} / {property.images.length}
              </div>
            </div>

            {/* Thumbnail Row */}
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {property.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImageIndex === idx ? 'border-amber-400 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Pricing & Key Highlights */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Offer Price</span>
              <div className="text-3xl font-black text-amber-400">{property.formattedPrice}</div>
              <div className="flex items-center space-x-1.5 text-xs text-slate-400 mt-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{property.location.address}</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <a
                href={`https://wa.me/${property.agent.whatsapp}?text=Hello%20New%20Diganto,%20I%20am%20interested%20in%20${encodeURIComponent(property.title)}%20(ID:%20${property.id})`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all flex items-center space-x-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Advisory</span>
              </a>
              <a
                href={`tel:${property.agent.phone}`}
                className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Agent</span>
              </a>
            </div>
          </div>

          {/* Specifications Grid */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Key Features & Dimensions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {property.features.bedrooms > 0 && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center space-x-3">
                  <Bed className="w-6 h-6 text-amber-400" />
                  <div>
                    <div className="text-xs text-slate-400">Bedrooms</div>
                    <div className="text-sm font-bold text-slate-200">{property.features.bedrooms} Suites</div>
                  </div>
                </div>
              )}
              {property.features.bathrooms > 0 && (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center space-x-3">
                  <Bath className="w-6 h-6 text-amber-400" />
                  <div>
                    <div className="text-xs text-slate-400">Bathrooms</div>
                    <div className="text-sm font-bold text-slate-200">{property.features.bathrooms} Baths</div>
                  </div>
                </div>
              )}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center space-x-3">
                <Square className="w-6 h-6 text-amber-400" />
                <div>
                  <div className="text-xs text-slate-400">Total Area</div>
                  <div className="text-sm font-bold text-slate-200">{property.features.areaSqFt.toLocaleString()} sq.ft</div>
                </div>
              </div>
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center space-x-3">
                <Calendar className="w-6 h-6 text-amber-400" />
                <div>
                  <div className="text-xs text-slate-400">Completion</div>
                  <div className="text-sm font-bold text-slate-200">{property.features.completionYear}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-2">Architectural Description</h3>
            <p className="text-slate-300 leading-relaxed text-sm font-light bg-slate-950/50 p-4 rounded-xl border border-slate-800">
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Included Luxury Amenities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {property.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs font-medium text-slate-200 bg-slate-950 p-3 rounded-lg border border-slate-800/80">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Schedule Private Tour Form */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center space-x-2 text-amber-400 font-semibold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Schedule a Private Site Tour</span>
            </div>
            {submitted ? (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-medium text-center">
                ✓ Thank you! Agent {property.agent.name} will contact you shortly to confirm your private tour.
              </div>
            ) : (
              <form onSubmit={handleTourSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={tourName}
                  onChange={(e) => setTourName(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number (e.g. 01941911517)"
                  value={tourPhone}
                  onChange={(e) => setTourPhone(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl px-4 py-2.5 text-xs flex items-center justify-center space-x-1.5 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Request Tour</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
