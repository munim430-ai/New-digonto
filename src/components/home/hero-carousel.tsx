"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_SLIDES } from "@/data/site";
import { Container } from "@/components/site/section";
import { DisplayHeading } from "@/components/site/display-heading";

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const progressRef = useRef<HTMLParagraphElement>(null);

  // Autoplay: advance every 6s, resetting the timer whenever the slide changes.
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [index]);

  // Scroll progress readout (0% -> 100%). Updates the DOM node directly via ref
  // so scrolling never triggers React re-renders.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
        if (progressRef.current) {
          progressRef.current.textContent = `${pct}%`;
        }
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-forest-dark">
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={slide.heading}
          aria-hidden={i !== index}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          <img
            src={slide.image}
            alt={slide.heading}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-forest-dark/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Container className="flex flex-col items-center text-center">
              <DisplayHeading
                as={i === 0 ? "h1" : "h2"}
                className="text-[17vw] text-sand md:text-[10.5vw]"
              >
                {slide.heading}
              </DisplayHeading>
              <p className="mt-6 max-w-xl text-sm text-sand/80 md:text-base">
                {slide.sub}
              </p>
            </Container>
          </div>
        </div>
      ))}

      {/* Slide counter + dot navigation */}
      <div className="absolute inset-x-0 bottom-8 z-10">
        <Container className="flex items-center justify-between">
          <p className="font-mono text-xs text-sand/70">
            0{index + 1} &mdash; 05
          </p>
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((slide, i) => (
              <button
                key={slide.heading}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-3 w-3 rounded-full border border-sand/60 p-2 transition-colors duration-300 hover:bg-sand/30 ${
                  i === index ? "bg-sand" : ""
                }`}
              />
            ))}
          </div>
        </Container>
      </div>

      {/* Fixed scroll progress readout (decorative, never intercepts clicks) */}
      <p
        ref={progressRef}
        className="pointer-events-none fixed bottom-8 right-8 z-40 hidden font-mono text-xs text-sand/80 md:block"
      >
        0%
      </p>
    </section>
  );
}
