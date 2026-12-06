'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

const RENOVATION_AREAS = [
  { name: 'Kitchen Remodeling', img: '/generated/3d_split_kitchen.png' },
  { name: 'Bathroom Upgrades', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' },
  { name: 'Complete Floor Replacement', img: '/generated/fac_tiles_flooring.png' },
  { name: 'Façade Modernization', img: '/generated/3d_split_villa_exterior.png' },
];

const TIMELINE = [
  { step: '01', title: 'Structural Audit & 3D Redesign' },
  { step: '02', title: 'Protected Demolition' },
  { step: '03', title: 'MEP Replacement & Joinery' },
  { step: '04', title: 'Final Finishing & Polish' },
];

export default function RenovationProjectPage() {
  const [specsOpen, setSpecsOpen] = useState(false);

  return (
    <div className="bg-[#f5f6f8] min-h-screen">
      <section className="relative h-[65vh] min-h-[480px] w-full overflow-hidden bg-[#0b162c]">
        <Image
          src="/services/service_renovation_1787300085173.jpg"
          alt="Renovation Projects"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/40 to-transparent" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-14">
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-semibold mb-2 block">
            Transformation &amp; Upgrades
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold text-white">
            Renovation
          </h1>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 space-y-20">
        <section>
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Remodeling scopes
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {RENOVATION_AREAS.map((cat) => (
              <div key={cat.name} className="glass-shine group relative aspect-[4/3] overflow-hidden bg-neutral-200 border border-white/40 rounded-2xl shadow-md hover:-translate-y-1 transition-all duration-500">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  sizes="300px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/85 via-[#0b162c]/20 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 p-3 rounded-xl glass-dark">
                  <span className="font-bold text-sm sm:text-base text-white">{cat.name}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Renovation phases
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

        <section className="glass-card rounded-2xl">
          <button
            onClick={() => setSpecsOpen(!specsOpen)}
            className="w-full p-6 flex items-center justify-between text-left"
          >
            <span className="font-bold text-xl text-[#0b162c]">
              Structural safety &amp; dust containment
            </span>
            <ChevronDown className={`w-5 h-5 text-[#5c677d] transition-transform ${specsOpen ? 'rotate-180' : ''}`} />
          </button>
          {specsOpen && (
            <div className="px-6 pb-6 pt-2 border-t border-slate-200/80 text-xs text-[#5c677d] space-y-2">
              <p>• Containment: Sealed dust partitions and floor protection during interior work.</p>
              <p>• Structural Integrity: Core column verification prior to non-loadbearing wall removal.</p>
              <p>• MEP Upgrade: Full rewiring to current electrical safety loads with dedicated conduits.</p>
            </div>
          )}
        </section>

        <section className="glass-dark glass-shine p-10 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-2xl md:text-3xl text-white">Transform your space</h2>
            <p className="text-sm text-white/80 mt-1">Book an on-site renovation audit</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/gallery"
              className="px-7 py-3.5 border border-white/40 text-xs uppercase tracking-wider font-bold rounded-full text-white hover:bg-white hover:text-[#0b162c] transition-all hover:scale-105"
            >
              Explore Ideas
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
