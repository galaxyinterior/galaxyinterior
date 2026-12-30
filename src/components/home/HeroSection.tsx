'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { db } from '@/lib/firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideData {
  id: string;
  imageUrl: string;
  title: string;
}

const DEFAULT_SLIDES: SlideData[] = [
  {
    id: 'slide-1',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=2400',
    title: "Spaces You'll Love Living In."
  },
  {
    id: 'slide-2',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=85&w=2400',
    title: "Crafted With Architectural Precision."
  },
  {
    id: 'slide-3',
    imageUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=85&w=2400',
    title: "From Concept To Reality."
  }
];

export default function HeroSection() {
  const [slides, setSlides] = useState<SlideData[]>(DEFAULT_SLIDES);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    try {
      const q = query(collection(db, 'hero_slides'), orderBy('order', 'asc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        if (!snapshot.empty) {
          const fetchedSlides: SlideData[] = snapshot.docs.map(doc => ({
            id: doc.id,
            imageUrl: doc.data().imageUrl || DEFAULT_SLIDES[0].imageUrl,
            title: doc.data().title || "Spaces You'll Love Living In."
          }));
          setSlides(fetchedSlides);
        }
      }, (err) => {
        console.warn("Using default hero slides:", err.message);
      });
      return () => unsubscribe();
    } catch {
      // Offline fallback
    }
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[88vh] min-h-[560px] max-h-[900px] w-full overflow-hidden bg-[#0b162c]">
      {/* Background Slides */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <Image
            src={slide.imageUrl}
            alt="Interior Designers and Construction Company in Jharkhand and Bihar — Galaxy Interior"
            fill
            priority={idx === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/92 via-[#0b162c]/35 to-[#0b162c]/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(241,184,33,0.14),transparent_55%)] pointer-events-none" />
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-20 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-16 md:pb-24">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
            Premium Interior Design, Architecture &amp; Turnkey Construction in Jharkhand &amp; Bihar
          </h1>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/gallery"
              className="glass-shine px-8 py-3.5 bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] text-xs uppercase tracking-widest font-bold rounded-full transition-all shadow-[0_10px_30px_rgba(241,184,33,0.35)] hover:shadow-[0_14px_38px_rgba(241,184,33,0.55)] hover:scale-105"
            >
              Explore Designs
            </Link>

            <Link
              href="/#inquire"
              className="glass-shine glass-pill px-8 py-3.5 text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#0b162c] rounded-full transition-all hover:scale-105"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        {/* Slide Controls */}
        {slides.length > 1 && (
          <div className="absolute bottom-16 right-24 md:right-28 flex items-center space-x-3 text-white/90 glass-dark px-3.5 py-2 rounded-full">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-9 h-9 glass-pill rounded-full flex items-center justify-center hover:bg-[#f1b821] hover:text-[#0b162c] transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs tracking-widest font-mono text-white/95 px-1">
              0{currentSlide + 1} / 0{slides.length}
            </span>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-9 h-9 glass-pill rounded-full flex items-center justify-center hover:bg-[#f1b821] hover:text-[#0b162c] transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
