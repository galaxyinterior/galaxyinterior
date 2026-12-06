'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  room: string;
  image: string;
}

const DEFAULT_GALLERY: GalleryItem[] = [
  { id: '1', title: 'Grand Double-Height Salon', room: 'living', image: '/generated/3d_split_living_room.png' },
  { id: '2', title: 'Island Modular Kitchen', room: 'kitchen', image: '/generated/3d_split_kitchen.png' },
  { id: '3', title: 'Master Sanctuary Suite', room: 'bedroom', image: '/generated/3d_split_bedroom.png' },
  { id: '4', title: 'Contemporary Villa Façade', room: 'architecture', image: '/generated/3d_split_villa_exterior.png' },
  { id: '5', title: 'Fluted Media Wall', room: 'living', image: '/generated/inspiration_tv_unit.jpg' },
  { id: '6', title: 'Architectural False Ceiling', room: 'ceiling', image: '/generated/inspiration_false_ceiling.jpg' },
  { id: '7', title: 'Italian Botticino Flooring', room: 'flooring', image: '/generated/fac_tiles_flooring.png' },
  { id: '8', title: 'Executive Timber Study', room: 'office', image: '/generated/fur_desk_1776429583007.png' },
  { id: '9', title: 'Minimalist Modular Kitchen', room: 'kitchen', image: '/generated/inspiration_modular_kitchen.jpg' },
  { id: '10', title: 'Bespoke Fluted Wardrobe', room: 'bedroom', image: '/generated/furniture_wardrobe.png' },
  { id: '11', title: 'Cantilevered Villa Elevation', room: 'architecture', image: '/generated/3d_elevation_hero.png' },
  { id: '12', title: 'Lounge Seating Suite', room: 'living', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200' },
];

const ROOM_FILTERS = [
  { id: 'all', label: 'All Spaces' },
  { id: 'living', label: 'Living' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'office', label: 'Office' },
];

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    try {
      const q = query(collection(db, 'gallery_images'), orderBy('createdAt', 'desc'));
      const unsub = onSnapshot(q, (snapshot) => {
        if (!snapshot.empty) {
          const fetched = snapshot.docs.map(doc => ({
            id: doc.id,
            title: doc.data().title || 'Interior Design',
            room: doc.data().category || doc.data().room || 'living',
            image: doc.data().url || doc.data().imageUrl || DEFAULT_GALLERY[0].image
          }));
          setItems([...fetched, ...DEFAULT_GALLERY]);
        }
      }, (err) => {
        console.warn("Using default gallery items:", err.message);
      });
      return () => unsub();
    } catch {
      // Offline fallback
    }
  }, []);

  const filtered = activeFilter === 'all'
    ? items
    : items.filter(it => it.room === activeFilter);

  const openLightbox = (index: number) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filtered.length);
    }
  };

  const prevLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filtered.length) % filtered.length);
    }
  };

  const currentLightboxItem = activeLightboxIndex !== null ? filtered[activeLightboxIndex] : null;

  return (
    <div className="relative pt-24 pb-20 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] min-h-screen overflow-hidden">
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#f1b821]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="py-12 border-b border-slate-200/80 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
              Inspiration Gallery
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-[#0b162c]">
              Design ideas
            </h1>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {ROOM_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`glass-shine px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full border transition-all whitespace-nowrap ${
                  activeFilter === f.id
                    ? 'bg-[#0b162c] text-[#f1b821] border-[#0b162c] shadow-sm'
                    : 'glass-card text-[#5c677d] hover:text-[#0b162c]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Image-First Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 py-12">
          {filtered.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              onClick={() => openLightbox(index)}
              className="glass-card glass-shine group cursor-pointer rounded-3xl overflow-hidden hover:-translate-y-1 p-3"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 rounded-2xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="pt-4 px-2 pb-1 flex items-center justify-between">
                <span className="font-bold text-lg text-[#0b162c] truncate pr-2 group-hover:text-[#c99a2c] transition-colors">
                  {item.title}
                </span>
                <span className="text-[11px] uppercase tracking-widest text-[#0b162c] bg-[#f1b821]/20 px-2.5 py-1 rounded-full font-bold shrink-0">
                  Enquire
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {currentLightboxItem && (
        <div className="fixed inset-0 z-50 bg-[#0b162c]/95 backdrop-blur-md flex flex-col justify-between p-6 md:p-10">
          <div className="flex justify-between items-center text-white z-20">
            <span className="font-bold text-2xl">
              {currentLightboxItem.title}
            </span>
            <button
              onClick={closeLightbox}
              className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/10"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            <div className="relative w-full h-full max-h-[75vh]">
              <Image
                src={currentLightboxItem.image}
                alt={currentLightboxItem.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* Prev/Next buttons */}
            <button
              onClick={prevLightbox}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 border border-white/20 rounded-full text-white flex items-center justify-center hover:bg-white/20"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextLightbox}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 border border-white/20 rounded-full text-white flex items-center justify-center hover:bg-white/20"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="flex justify-between items-center z-20">
            <span className="text-xs font-mono text-white/60">
              0{(activeLightboxIndex ?? 0) + 1} / 0{filtered.length}
            </span>
            <Link
              href="/#inquire"
              onClick={closeLightbox}
              className="px-8 py-3 bg-[#f1b821] text-[#0b162c] text-xs uppercase tracking-wider font-bold rounded-full hover:bg-[#fcd34d] transition-all"
            >
              Enquire About This Design
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
