import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Property } from "@/data/properties";

export default function PropertyCard({ property }: { property: Property }) {
  const specs: string[] = [];
  if (property.features.bedrooms > 0) {
    specs.push(`${property.features.bedrooms} Beds`);
  }
  if (property.features.bathrooms > 0) {
    specs.push(`${property.features.bathrooms} Baths`);
  }
  specs.push(`${property.features.areaSqFt.toLocaleString()} sq.ft`);
  if (property.features.floorLevel) {
    specs.push(property.features.floorLevel);
  }

  return (
    <Link
      href={`/residences/${property.id}`}
      className="group block overflow-hidden rounded-2xl border border-forest-dark/10 bg-cream transition-shadow hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {property.isNew && (
            <span className="rounded-full bg-forest px-2 py-1 text-[10px] uppercase tracking-widest text-sand">
              New
            </span>
          )}
          {property.verified && (
            <span className="rounded-full bg-cream-dark px-2 py-1 text-[10px] uppercase tracking-widest text-forest-dark">
              Verified
            </span>
          )}
        </div>
        <span className="absolute top-3 right-3 rounded-full bg-forest-dark/70 px-2 py-1 font-mono text-[10px] text-sand backdrop-blur">
          {property.id.toUpperCase()}
        </span>
      </div>
      <div className="p-6">
        <p className="font-display text-3xl text-golden">{property.formattedPrice}</p>
        <h3 className="mt-2 text-lg font-semibold text-forest-dark">{property.title}</h3>
        <p className="mt-1 text-xs text-forest-dark/60">{property.location.address}</p>
        <div className="mt-4 flex flex-wrap gap-4 border-t border-forest-dark/10 pt-4 text-xs text-forest-dark/70">
          {specs.map((spec) => (
            <span key={spec}>{spec}</span>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.2em] text-golden">See more</span>
          <ArrowRight
            size={16}
            className="text-golden transition-transform group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
