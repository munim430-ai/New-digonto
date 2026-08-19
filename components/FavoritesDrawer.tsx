'use client';

import React from 'react';
import { Property } from '../data/properties';
import { X, Heart, MapPin, Trash2, ArrowUpRight } from 'lucide-react';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favoriteProperties: Property[];
  onRemoveFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favoriteProperties,
  onRemoveFavorite,
  onSelectProperty,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 text-white h-full flex flex-col justify-between shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h2 className="text-lg font-bold text-slate-100">Saved Favorites</h2>
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-amber-400 font-bold text-xs">
              {favoriteProperties.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          {favoriteProperties.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Heart className="w-12 h-12 text-slate-700 mx-auto stroke-1" />
              <p className="text-slate-400 text-sm font-light">No saved properties yet.</p>
              <p className="text-xs text-slate-500">
                Click the heart icon on any property card to save it for later.
              </p>
            </div>
          ) : (
            favoriteProperties.map((property) => (
              <div
                key={property.id}
                className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex space-x-3 group relative"
              >
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-20 h-20 rounded-lg object-cover bg-slate-900 shrink-0"
                />
                <div className="flex-1 space-y-1">
                  <div className="text-xs font-bold text-amber-400">{property.formattedPrice}</div>
                  <h4
                    onClick={() => {
                      onSelectProperty(property);
                      onClose();
                    }}
                    className="text-sm font-bold text-slate-200 hover:text-amber-400 cursor-pointer line-clamp-1"
                  >
                    {property.title}
                  </h4>
                  <div className="flex items-center space-x-1 text-[11px] text-slate-400">
                    <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                    <span className="truncate">{property.location.area}</span>
                  </div>
                </div>

                <button
                  onClick={() => onRemoveFavorite(property.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-900"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {favoriteProperties.length > 0 && (
          <div className="p-6 border-t border-slate-800 bg-slate-950">
            <a
              href={`https://wa.me/8801711000111?text=Hello%20New%20Diganto,%20I%20have%20saved%20${favoriteProperties.length}%20properties%20and%20would%20like%20to%20inquire.`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider text-center block"
            >
              Inquire All Favorites on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
