'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface RoomCategory {
  id: string;
  name: string;
  designs: {
    title: string;
    image: string;
    tag: string;
  }[];
}

const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'living',
    name: 'Living Room',
    designs: [
      { title: 'Double Height Salon', image: '/generated/3d_split_living_room.png', tag: 'Modern' },
      { title: 'Minimalist Lounge', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200', tag: 'Contemporary' },
      { title: 'Warm Wood Drawing', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200', tag: 'Warm Natural' }
    ]
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    designs: [
      { title: 'Master Sanctuary', image: '/generated/3d_split_bedroom.png', tag: 'Luxury' },
      { title: 'Minimalist Suite', image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200', tag: 'Minimal' },
      { title: 'Acoustic Headboard Suite', image: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=1200', tag: 'Bespoke' }
    ]
  },
  {
    id: 'kitchen',
    name: 'Modular Kitchen',
    designs: [
      { title: 'Quartz Waterfall Island', image: '/generated/3d_split_kitchen.png', tag: 'Island' },
      { title: 'Handleless Matte Kitchen', image: '/generated/inspiration_modular_kitchen.jpg', tag: 'Parallel' },
      { title: 'Warm Timber Cabinetry', image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1200', tag: 'L-Shaped' }
    ]
  },
  {
    id: 'bathroom',
    name: 'Bathroom',
    designs: [
      { title: 'Italian Botticino Vanity', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200', tag: 'Luxury' },
      { title: 'Concealed Rain Sanctuary', image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=1200', tag: 'Minimal' },
      { title: 'Terrazzo Powder Room', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=1200', tag: 'Contemporary' }
    ]
  },
  {
    id: 'tv-unit',
    name: 'TV Unit',
    designs: [
      { title: 'Fluted Panel Media Wall', image: '/generated/inspiration_tv_unit.jpg', tag: 'Feature Wall' },
      { title: 'Marble Slat Console', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200', tag: 'Integrated' },
      { title: 'Floating Minimal Credenza', image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=1200', tag: 'Minimal' }
    ]
  },
  {
    id: 'false-ceiling',
    name: 'False Ceiling',
    designs: [
      { title: 'Cove Shadowline Profile', image: '/generated/inspiration_false_ceiling.jpg', tag: 'Architectural' },
      { title: 'Magnetic COB Track Grid', image: '/generated/fac_false_ceiling.png', tag: 'Modern' },
      { title: 'Rafter Acoustic Layer', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200', tag: 'Timber' }
    ]
  },
  {
    id: 'office',
    name: 'Office',
    designs: [
      { title: 'Executive Study', image: '/generated/fur_desk_1776429583007.png', tag: 'Private Study' },
      { title: 'Conference Suite', image: '/generated/fur_conference_1776429640881.png', tag: 'Commercial' },
      { title: 'Ergonomic Workstation', image: '/generated/furniture_office_chair.png', tag: 'Studio' }
    ]
  }
];

export default function ExploreRoomsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('living');
  const current = ROOM_CATEGORIES.find((c) => c.id === activeCategory) || ROOM_CATEGORIES[0];

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-white via-[#f8fafc] to-[#f1f5f9] border-y border-slate-200/80 overflow-hidden">
      <div className="absolute top-12 right-12 w-80 h-80 bg-[#f1b821]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
              Room Inspirations
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0b162c]">
              Explore by room
            </h2>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-bold text-[#c99a2c] hover:text-[#0b162c] transition-colors"
          >
            <span>View All Rooms</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Room Category Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-4 scrollbar-none border-b border-slate-200/80 mb-10">
          {ROOM_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`glass-shine px-5 py-2 text-sm whitespace-nowrap rounded-full transition-all font-semibold ${
                activeCategory === cat.id
                  ? 'bg-[#0b162c] text-[#f1b821] shadow-[0_8px_20px_-6px_rgba(11,22,44,0.4)]'
                  : 'glass-card text-[#5c677d] hover:text-[#0b162c]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Room Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {current.designs.map((design) => (
            <Link
              key={design.title}
              href={`/gallery?room=${activeCategory}`}
              className="glass-card glass-shine group block rounded-2xl overflow-hidden hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={design.image}
                  alt={design.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-xl text-[#0b162c] group-hover:text-[#f1b821] transition-colors">
                    {design.title}
                  </h3>
                  <span className="text-xs text-[#5c677d] tracking-wide block mt-0.5">
                    {design.tag}
                  </span>
                </div>
                <span className="text-xs uppercase tracking-widest text-[#f1b821] group-hover:text-[#0b162c] font-bold transition-colors">
                  Explore
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
