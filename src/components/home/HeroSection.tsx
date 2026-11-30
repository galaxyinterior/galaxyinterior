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
            alt="Galaxy Interior Architecture"
            fill
            priority={idx === 0}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/40 to-transparent" />
        </div>
      ))}

      {/* Hero Content */}
      <div className="relative z-20 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-16 md:pb-24">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight">
            Spaces You&apos;ll Love Living In.
          </h1>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/gallery"
              className="px-8 py-3.5 bg-[#f1b821] text-[#0b162c] text-xs uppercase tracking-widest font-bold hover:bg-[#fcd34d] rounded-full transition-all shadow-md hover:scale-105"
            >
              Explore Designs
            </Link>

            <Link
              href="/#inquire"
              className="px-8 py-3.5 bg-transparent border border-white/40 text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#0b162c] rounded-full transition-all hover:scale-105"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        {/* Slide Controls */}
        {slides.length > 1 && (
          <div className="absolute bottom-16 right-24 md:right-28 flex items-center space-x-3 text-white/80">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs tracking-widest font-mono text-white/90">
              0{currentSlide + 1} / 0{slides.length}
            </span>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
