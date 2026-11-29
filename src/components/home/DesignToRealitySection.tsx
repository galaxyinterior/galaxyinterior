'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ComparisonPair {
  id: string;
  title: string;
  renderImg: string;
  realImg: string;
}

const COMPARISON_PAIRS: ComparisonPair[] = [
  {
    id: 'living',
    title: 'Living Salon',
    renderImg: '/generated/3d_interior_hero.png',
    realImg: '/generated/3d_split_living_room.png'
  },
  {
    id: 'bedroom',
    title: 'Master Suite',
    renderImg: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1600',
    realImg: '/generated/3d_split_bedroom.png'
  },
  {
    id: 'kitchen',
    title: 'Modular Kitchen',
    renderImg: '/generated/inspiration_modular_kitchen.jpg',
    realImg: '/generated/3d_split_kitchen.png'
  },
  {
    id: 'villa',
    title: 'Villa Elevation',
    renderImg: '/generated/3d_elevation_hero.png',
    realImg: '/generated/3d_split_villa_exterior.png'
  }
];

export default function DesignToRealitySection() {
  const [selectedId, setSelectedId] = useState<string>('living');
  const [sliderPos, setSliderPos] = useState<number>(50);

  const active = COMPARISON_PAIRS.find(p => p.id === selectedId) || COMPARISON_PAIRS[0];

  return (
    <section className="py-20 md:py-28 bg-[#0b162c] text-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
              Execution Fidelity
            </span>
            <h2 className="text-3xl md:text-5xl font-editorial font-normal text-white">
              Design to reality
            </h2>
          </div>

          {/* Pair selector */}
          <div className="flex items-center space-x-2">
            {COMPARISON_PAIRS.map(pair => (
              <button
                key={pair.id}
                onClick={() => setSelectedId(pair.id)}
                className={`px-3.5 py-1.5 text-xs uppercase tracking-wider font-semibold border transition-colors ${
                  selectedId === pair.id
                    ? 'bg-[#f1b821] text-[#0b162c] border-[#f1b821]'
                    : 'bg-white/5 text-white/70 border-white/20 hover:border-[#f1b821] hover:text-white'
                }`}
              >
                {pair.title}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Comparison Slider */}
        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full max-h-[620px] overflow-hidden select-none border border-white/10 bg-neutral-900 shadow-2xl">
          {/* Completed Project Image (Base) */}
          <Image
            src={active.realImg}
            alt={`${active.title} Completed Project`}
            fill
            sizes="100vw"
            className="object-cover"
          />

          {/* 3D Design Image (Clipped Layer) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <Image
              src={active.renderImg}
              alt={`${active.title} 3D Design`}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          {/* Draggable Divider Line */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-[#f1b821] shadow-2xl z-20 pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#f1b821] text-[#0b162c] flex items-center justify-center shadow-lg text-xs font-black">
              ↔
            </div>
          </div>

          {/* Invisible Range Input for Smooth Dragging */}
          <input
            type="range"
            min={0}
            max={100}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            aria-label="Comparison slider"
          />

          {/* Overlaid Badges */}
          <div className="absolute top-6 left-6 z-10 px-3 py-1 bg-[#0b162c]/80 backdrop-blur-sm border border-white/10 text-white text-xs uppercase tracking-wider font-semibold pointer-events-none">
            3D Design
          </div>
          <div className="absolute top-6 right-6 z-10 px-3 py-1 bg-[#0b162c]/80 backdrop-blur-sm border border-white/10 text-[#f1b821] text-xs uppercase tracking-wider font-semibold pointer-events-none">
            Completed Project
          </div>
        </div>
      </div>
    </section>
  );
}
