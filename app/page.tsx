'use client';

import React, { useState } from 'react';
import { SAMPLE_PROPERTIES, Property } from '../data/properties';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { FeaturedProperties } from '../components/FeaturedProperties';
import { PropertyModal } from '../components/PropertyModal';
import { EMICalculator } from '../components/EMICalculator';
import { Neighborhoods } from '../components/Neighborhoods';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { SellerCTA } from '../components/SellerCTA';
import { FavoritesDrawer } from '../components/FavoritesDrawer';
import { Footer } from '../components/Footer';

export default function Home() {
  const [propertiesList, setPropertiesList] = useState<Property[]>(SAMPLE_PROPERTIES);
  const [favorites, setFavorites] = useState<string[]>(['nd-001']); // Default favorite for showcase
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState<boolean>(false);

  // Toggle favorite ID
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Search filter handler from Hero
  const handleSearch = (filters: {
    purpose: string;
    area: string;
    propertyType: string;
    maxPrice: number;
  }) => {
    const filtered = SAMPLE_PROPERTIES.filter((p) => {
      const matchPurpose =
        filters.purpose === 'all' || p.purpose.toLowerCase() === filters.purpose.toLowerCase();

      const matchArea =
        filters.area === 'All' ||
        p.location.area.toLowerCase().includes(filters.area.toLowerCase()) ||
        p.location.address.toLowerCase().includes(filters.area.toLowerCase());

      const matchType =
        filters.propertyType === 'All' ||
        p.propertyType.toLowerCase() === filters.propertyType.toLowerCase();

      const matchPrice = p.price <= filters.maxPrice;

      return matchPurpose && matchArea && matchType && matchPrice;
    });

    setPropertiesList(filtered);

    // Scroll to properties grid smoothly
    const element = document.getElementById('properties');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Select area from Neighborhoods
  const handleSelectArea = (areaName: string) => {
    const filtered = SAMPLE_PROPERTIES.filter((p) =>
      p.location.area.toLowerCase().includes(areaName.toLowerCase())
    );
    setPropertiesList(filtered);

    const element = document.getElementById('properties');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll helper
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const favoriteProperties = SAMPLE_PROPERTIES.filter((p) => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Bar */}
      <Navbar
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero onSearch={handleSearch} />

        {/* Featured Properties Section */}
        <FeaturedProperties
          properties={propertiesList}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onSelectProperty={(property) => setSelectedProperty(property)}
        />

        {/* Neighborhoods Section */}
        <Neighborhoods onSelectArea={handleSelectArea} />

        {/* EMI Mortgage Calculator */}
        <EMICalculator />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Seller CTA Form */}
        <SellerCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Property Details Modal */}
      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        isFavorite={selectedProperty ? favorites.includes(selectedProperty.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Saved Favorites Side Drawer */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favoriteProperties={favoriteProperties}
        onRemoveFavorite={handleToggleFavorite}
        onSelectProperty={(property) => setSelectedProperty(property)}
      />
    </div>
  );
}
