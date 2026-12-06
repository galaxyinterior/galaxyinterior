'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';

const CIVIL_STAGES = [
  { name: 'RCC Foundation & Columns', img: '/generated/proc_planning.png' },
  { name: 'Brickwork & Plastering', img: '/generated/project_ongoing_1.png' },
  { name: 'Electrical & Plumbing MEP', img: '/generated/2d_electrical_plan.png' },
  { name: 'Waterproofing & Curing', img: '/generated/3d_split_villa_exterior.png' },
];

const MATERIALS = [
  { name: 'Fe-550D TMT Steel', grade: 'Tata Tiscon / Jindal Panther', img: '/generated/srv_construction.png' },
  { name: 'Portland Cement Grade 53', grade: 'UltraTech Super', img: '/generated/fac_tiles_flooring.png' },
  { name: 'Waterproofing Barrier', grade: 'Dr. Fixit Chemical Membrane', img: '/generated/fac_putty_painting.png' },
  { name: 'River Sand & Aggregate', grade: 'Laboratory Tested Silt Free', img: '/generated/fac_wooden_work.png' },
];

const TIMELINE = [
  { step: '01', title: 'Soil Test & Vastu Blueprint' },
  { step: '02', title: 'Structural RCC Framework' },
  { step: '03', title: 'Brickwork & MEP Concealment' },
  { step: '04', title: 'Finishes & Handover' },
];

export default function ConstructionProjectPage() {
  const [specsOpen, setSpecsOpen] = useState(false);

  return (
    <div className="bg-[#f5f6f8] min-h-screen">
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[480px] w-full overflow-hidden bg-[#0b162c]">
        <Image
          src="/services/service_construction_1787300029220.jpg"
          alt="Home Construction"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/40 to-transparent" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-14">
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-semibold mb-2 block">
            Civil &amp; Structural
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold text-white">
            Home Construction
          </h1>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 space-y-20">
        {/* Civil Categories */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Structural scope
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {CIVIL_STAGES.map((cat) => (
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

        {/* Material Standards */}
        <section className="glass-card rounded-3xl p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Certified materials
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

        {/* Timeline */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Construction phases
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

        {/* Expandable Specifications */}
        <section className="glass-card rounded-2xl">
          <button
            onClick={() => setSpecsOpen(!specsOpen)}
            className="w-full p-6 flex items-center justify-between text-left"
          >
            <span className="font-bold text-xl text-[#0b162c]">
              Engineering specifications &amp; testing protocols
            </span>
            <ChevronDown className={`w-5 h-5 text-[#5c677d] transition-transform ${specsOpen ? 'rotate-180' : ''}`} />
          </button>
          {specsOpen && (
            <div className="px-6 pb-6 pt-2 border-t border-slate-200/80 text-xs text-[#5c677d] space-y-2">
              <p>• Structural RCC: 100% Fe-550D TMT steel with certified elongation and bend test reports.</p>
              <p>• Concrete: Machine batching with cube testing at 7, 14, and 28 days for compressive strength.</p>
              <p>• Foundation: Tailored to standard SPT borehole soil test with anti-termite chemical soil injection.</p>
              <p>• Quality Audit: Dedicated resident civil site engineer with daily photographic logs.</p>
            </div>
          )}
        </section>

        {/* Call to action */}
        <section className="glass-dark glass-shine p-10 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-2xl md:text-3xl text-white">Plan your construction</h2>
            <p className="text-sm text-white/80 mt-1">Calculate construction cost for your plot</p>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href="/pricing/calculator"
              className="px-7 py-3.5 border border-white/40 text-xs uppercase tracking-wider font-bold rounded-full text-white hover:bg-white hover:text-[#0b162c] transition-all hover:scale-105"
            >
              Cost Estimator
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
