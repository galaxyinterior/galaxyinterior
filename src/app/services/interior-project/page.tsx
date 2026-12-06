'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

const CATEGORIES = [
  { name: 'Modular Kitchens', img: '/generated/3d_split_kitchen.png' },
  { name: 'Living Rooms', img: '/generated/3d_split_living_room.png' },
  { name: 'Master Bedrooms', img: '/generated/3d_split_bedroom.png' },
  { name: 'False Ceilings', img: '/generated/inspiration_false_ceiling.jpg' },
  { name: 'Custom Wardrobes', img: '/generated/furniture_wardrobe.png' },
  { name: 'Flooring & Panelling', img: '/generated/inspiration_wall_panelling.jpg' },
];

const MATERIALS = [
  { name: 'Marine Ply BWP 710', grade: 'Century Club Prime', img: '/generated/fac_wooden_work.png' },
  { name: 'European Hardware', grade: 'Hettich / Häfele', img: '/generated/fac_wooden_flooring.png' },
  { name: 'Italian Botticino Marble', grade: 'Imported Slab', img: '/generated/fac_tiles_flooring.png' },
  { name: 'Architectural Lighting', grade: 'Philips 3000K Tracks', img: '/generated/fac_false_ceiling.png' },
];

const TIMELINE = [
  { step: '01', title: 'Consultation & 3D Walkthrough' },
  { step: '02', title: 'Material & Joinery Selection' },
  { step: '03', title: 'Factory Fabrication' },
  { step: '04', title: 'On-Site Installation' },
];

export default function InteriorProjectPage() {
  const [specsOpen, setSpecsOpen] = useState(false);

  return (
    <div className="bg-[#f5f6f8] min-h-screen">
      {/* 1. Large Hero Photograph */}
      <section className="relative h-[65vh] min-h-[480px] w-full overflow-hidden bg-[#0b162c]">
        <Image
          src="/services/service_interior_1787300041689.jpg"
          alt="Luxury Interior Design"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/40 to-transparent" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-14">
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-semibold mb-2 block">
            Residential Architecture
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold text-white">
            Interior Design
          </h1>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 space-y-20">
        {/* 2. Visual Service Categories */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Spaces crafted
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="glass-shine group relative aspect-[4/3] overflow-hidden bg-neutral-200 border border-white/40 rounded-2xl shadow-md hover:-translate-y-1 transition-all duration-500">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  sizes="350px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/85 via-[#0b162c]/20 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 p-3 rounded-xl glass-dark">
                  <span className="font-bold text-base sm:text-lg text-white">{cat.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Material Selection */}
        <section className="glass-card rounded-3xl p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Material standards
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {MATERIALS.map((mat) => (
              <div key={mat.name} className="glass-card glass-shine rounded-2xl overflow-hidden hover:-translate-y-1">
                <div className="relative aspect-video w-full bg-neutral-100">
                  <Image src={mat.img} alt={mat.name} fill sizes="250px" className="object-cover" />
                </div>
                <div className="p-4">
                  <span className="block text-sm font-semibold text-[#0b162c]">{mat.name}</span>
                  <span className="text-xs text-[#5c677d] mt-0.5 block">{mat.grade}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Compact Visual Timeline */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Execution journey
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TIMELINE.map((t) => (
              <div key={t.step} className="glass-card glass-shine rounded-2xl p-6 hover:-translate-y-1">
                <span className="font-mono text-xs text-[#c99a2c] font-bold block mb-2">{t.step}</span>
                <span className="text-sm font-medium text-[#0b162c] leading-snug block">{t.title}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Expandable Specifications */}
        <section className="glass-card rounded-2xl">
          <button
            onClick={() => setSpecsOpen(!specsOpen)}
            className="w-full p-6 flex items-center justify-between text-left"
          >
            <span className="font-bold text-xl text-[#0b162c]">
              Technical specifications &amp; joinery details
            </span>
            <ChevronDown className={`w-5 h-5 text-[#5c677d] transition-transform ${specsOpen ? 'rotate-180' : ''}`} />
          </button>
          {specsOpen && (
            <div className="px-6 pb-6 pt-2 border-t border-slate-200/80 text-xs text-[#5c677d] space-y-2">
              <p>• Plywood: IS 710 Boiling Water Proof (BWP) 100% Calibrated Marine Grade.</p>
              <p>• Laminates &amp; Veneers: 1mm anti-fingerprint matte laminates and natural timber veneers with PU lacquer coat.</p>
              <p>• Hardware: Concealed soft-close hinges and tandem boxes tested for 100,000 cycles.</p>
              <p>• Warranty: 10-year structural joinery warranty with 3 scheduled annual checkups.</p>
            </div>
          )}
        </section>

        {/* 6. Pricing & Consultation Action */}
        <section className="glass-dark glass-shine p-10 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-2xl md:text-3xl text-white">Plan your interior project</h2>
            <p className="text-sm text-white/80 mt-1">Get an estimate based on your exact layout</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/pricing"
              className="px-7 py-3.5 border border-white/40 text-xs uppercase tracking-wider font-bold rounded-full text-white hover:bg-white hover:text-[#0b162c] transition-all hover:scale-105"
            >
              View Pricing
            </Link>
            <Link
              href="/#inquire"
              className="px-7 py-3.5 bg-[#f1b821] text-[#0b162c] text-xs uppercase tracking-wider font-bold rounded-full hover:bg-[#fcd34d] transition-all hover:scale-105 shadow-md"
            >
              Get a Quote
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
