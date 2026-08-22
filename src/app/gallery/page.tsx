"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { SAMPLE_PROPERTIES, NEIGHBORHOODS } from "@/data/properties";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Section, Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";

interface GalleryItem {
  src: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  ...SAMPLE_PROPERTIES.flatMap((property) =>
    property.images.map((src) => ({
      src: src.replace("w=1200", "w=1200"),
      caption: property.title + " — " + property.location.area,
    })),
  ),
  ...NEIGHBORHOODS.map((neighborhood) => ({
    src: neighborhood.image.replace("w=800", "w=1200"),
    caption: neighborhood.name + ", " + neighborhood.city + " — " + neighborhood.tagline,
  })),
];

export default function GalleryPage() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <Header />
      <main>
        <Section className="bg-forest-dark pt-44 pb-24 text-sand">
          <Container>
            <p className="text-xs uppercase tracking-[0.2em] text-golden">Gallery</p>
            <DisplayHeading as="h1" className="mt-3 text-[13vw] text-cream-dark md:text-[8rem]">
              Explore the Portfolio
            </DisplayHeading>
            <p className="mt-6 max-w-2xl text-sand/80">
              Residences, neighbourhoods and the details that define them — a visual tour of the
              New Diganto portfolio.
            </p>

            <div className="mt-16 columns-2 gap-6 md:columns-3 [&>*]:mb-6">
              {GALLERY_ITEMS.map((item, index) => (
                <button
                  key={`${item.src}-${index}`}
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-label={`View ${item.caption}`}
                  className="block w-full break-inside-avoid overflow-hidden rounded-2xl focus:outline-none"
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/95 p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-4xl text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selected.src}
              alt={selected.caption}
              className="mx-auto max-h-[80vh] w-auto rounded-xl"
            />
            <p className="mt-4 text-sm text-sand/80">{selected.caption}</p>
          </div>
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close image"
            className="absolute top-6 right-8 text-sand hover:text-cream-dark"
          >
            <X size={32} />
          </button>
        </div>
      )}
    </>
  );
}
