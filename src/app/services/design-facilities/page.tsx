'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

const DESIGN_DELIVERABLES = [
  { name: '2D Vastu Floor Plans', img: '/generated/2d_floor_plan.png' },
  { name: '3D Exterior Elevations', img: '/generated/3d_elevation_hero.png' },
  { name: 'Photorealistic Interiors', img: '/generated/3d_interior_hero.png' },
  { name: 'Electrical & MEP Schematics', img: '/generated/2d_electrical_plan.png' },
];

const TIMELINE = [
  { step: '01', title: 'Plot & Lifestyle Brief' },
  { step: '02', title: '2D Architectural Layout' },
  { step: '03', title: '4K 3D Walkthrough Renders' },
  { step: '04', title: 'Working Blueprint Dossier' },
];

export default function DesignFacilitiesPage() {
  const [specsOpen, setSpecsOpen] = useState(false);

  return (
    <div className="bg-[#f5f6f8] min-h-screen">
      <section className="relative h-[65vh] min-h-[480px] w-full overflow-hidden bg-[#0b162c]">
        <Image
          src="/services/service_design_1787300013035.jpg"
          alt="Architectural Design"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/40 to-transparent" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-14">
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-semibold mb-2 block">
            Planning &amp; Visualization
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold text-white">
            Architectural Design
          </h1>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 space-y-20">
        <section>
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Deliverables
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {DESIGN_DELIVERABLES.map((cat) => (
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
              Design milestones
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
              Dossier contents &amp; municipal standards
            </span>
            <ChevronDown className={`w-5 h-5 text-[#5c677d] transition-transform ${specsOpen ? 'rotate-180' : ''}`} />
          </button>
          {specsOpen && (
            <div className="px-6 pb-6 pt-2 border-t border-slate-200/80 text-xs text-[#5c677d] space-y-2">
              <p>• Floor Plans: Dimensioned layouts with Vastu quadrant alignments.</p>
              <p>• 3D Renders: High-resolution daylight and twilight lighting simulations.</p>
              <p>• Engineering: Structural column-beam grid, electrical conduit, and plumbing riser diagrams.</p>
            </div>
          )}
        </section>

        <section className="glass-dark glass-shine p-10 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-2xl md:text-3xl text-white">Ready for 3D blueprints?</h2>
            <p className="text-sm text-white/80 mt-1">Get custom floor plans and renders</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/gallery"
              className="px-7 py-3.5 border border-white/40 text-xs uppercase tracking-wider font-bold rounded-full text-white hover:bg-white hover:text-[#0b162c] transition-all hover:scale-105"
            >
              Explore Gallery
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
