'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Phone,
  MessageSquare,
  ArrowUpRight,
  ChevronDown,
  Star,
  Check,
  MapPin,
  Clock,
} from 'lucide-react';
import { RegionalPageData } from '@/data/seoRegions';
import { ALL_PROJECTS_CATALOG } from '@/data/projectsCatalog';

const COMMITMENTS = [
  'Transparent BOQ',
  'Written Work Order',
  '3D Design Before Execution',
  'Material Brand Specification',
  'Weekly Site Progress Report',
  'Dedicated Project Coordinator',
  'Written Warranty',
  'Stage-wise Payment',
  'Committed Handover Schedule',
  'After-Sales Service',
];

const MATERIAL_SPECS = [
  { name: 'CenturyPly / Greenply BWP 710', category: 'Marine Plywood', img: '/generated/fac_wooden_work.png' },
  { name: 'Tata Tiscon Fe-550D TMT', category: 'Structural Steel', img: '/generated/fac_wooden_flooring.png' },
  { name: 'Hettich & Häfele Hardware', category: 'Soft-Close Joinery', img: '/generated/fac_tiles_flooring.png' },
  { name: 'Havells & Philips 3000K', category: 'Electrical & Lighting', img: '/generated/fac_false_ceiling.png' },
];

const SITE_VISIT_STEPS = [
  { step: '01', title: 'Call / WhatsApp Booking', detail: 'Share plot or flat details' },
  { step: '02', title: 'On-Site Measurement', detail: 'Topography & laser survey' },
  { step: '03', title: '3D Design & Master BOQ', detail: 'Approved before execution' },
  { step: '04', title: 'Weekly Reports & Handover', detail: 'Committed completion date' },
];

export default function RegionalLandingView({ data }: { data: RegionalPageData }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Filter real regional projects from catalog
  const regionalProjects = ALL_PROJECTS_CATALOG.filter((p) => {
    if (data.cityFilter) {
      return p.city.toLowerCase() === data.cityFilter.toLowerCase();
    }
    return p.state.toLowerCase() === data.stateName.toLowerCase();
  }).slice(0, 6);

  return (
    <div className="bg-[#f5f6f8] min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative h-[68vh] min-h-[480px] w-full overflow-hidden bg-[#0b162c]">
        <Image
          src={data.heroImage}
          alt={data.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/95 via-[#0b162c]/50 to-[#0b162c]/25" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-14">
          <div className="max-w-3xl space-y-5">
            <span className="glass-dark inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest text-[#f1b821] font-bold">
              <MapPin className="w-3.5 h-3.5" />
              <span>{data.cityFilter ? `${data.cityFilter}, ${data.stateName}` : `${data.stateName} Regional Studio`}</span>
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1]">
              {data.h1}
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="tel:+919631980881"
                className="glass-shine inline-flex items-center space-x-2 px-7 py-3.5 bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] text-xs uppercase tracking-widest font-bold rounded-full shadow-lg hover:scale-105 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call +91 96319 80881</span>
              </a>
              <a
                href={`https://wa.me/919631980881?text=${encodeURIComponent(`Hello Galaxy Interior, I want to book a consultation for ${data.cityFilter || data.stateName}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-shine inline-flex items-center space-x-2 px-7 py-3.5 bg-[#25D366] text-white text-xs uppercase tracking-widest font-bold rounded-full shadow-lg hover:scale-105 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 space-y-20">
        {/* 2. Real Projects in This Region */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-1">
                Regional Portfolio
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
                Projects in {data.cityFilter || data.stateName}
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs uppercase tracking-widest font-bold text-[#c99a2c] hover:text-[#0b162c] inline-flex items-center gap-1"
            >
              <span>All Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {regionalProjects.map((proj) => (
              <Link
                key={proj.id}
                href={`/projects/${proj.id}`}
                className="glass-card glass-shine group block p-3.5 rounded-3xl hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-200">
                  <Image
                    src={proj.coverImage}
                    alt={`${proj.title} in ${proj.city} — Galaxy Interior`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {(proj.isConceptDesign || proj.status === 'concept') && (
                    <span className="absolute top-3 left-3 glass-dark px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold text-[#f1b821]">
                      Concept Design
                    </span>
                  )}
                </div>
                <div className="pt-4 px-1.5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-[#0b162c] group-hover:text-[#c99a2c] transition-colors">
                      {proj.title}
                    </h3>
                    <span className="text-xs text-[#5c677d] block mt-0.5">{proj.location} • {proj.area}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#0b162c]" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. Before & After Comparison */}
        <section className="glass-dark rounded-3xl p-6 sm:p-10 text-white">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-1">
                3D Design Before Execution
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-white">
                Before &amp; After Visualization
              </h2>
            </div>
            <span className="text-xs font-mono text-white/70">Slide to compare</span>
          </div>

          <div className="relative aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-2xl border border-white/20 select-none">
            <Image
              src={data.afterImage}
              alt={`${data.cityFilter || data.stateName} completed space`}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
              <Image
                src={data.beforeImage}
                alt={`${data.cityFilter || data.stateName} 3D design render`}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div
              className="absolute inset-y-0 w-0.5 bg-[#f1b821] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#f1b821] text-[#0b162c] flex items-center justify-center font-bold text-xs shadow-lg">
                ↔
              </div>
            </div>
            <input
              type="range"
              min={5}
              max={95}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Before and after comparison slider"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
            <span className="absolute bottom-3 left-3 glass-dark px-3 py-1 rounded-full text-[11px] font-bold text-[#f1b821] z-10">
              3D Concept
            </span>
            <span className="absolute bottom-3 right-3 glass-dark px-3 py-1 rounded-full text-[11px] font-bold text-white z-10">
              Final Execution
            </span>
          </div>
        </section>

        {/* 4. Interior & Construction Cost Details + Timelines */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card glass-shine rounded-3xl p-8 space-y-5">
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block">
              Interior Cost Details
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0b162c]">
              Custom Home Interiors
            </h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200">
                <span className="text-[11px] uppercase font-bold text-[#5c677d] block">Essential</span>
                <span className="font-bold text-lg text-[#0b162c] mt-1 block">₹1,250/sf</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#0b162c] text-white">
                <span className="text-[11px] uppercase font-bold text-[#f1b821] block">Premium</span>
                <span className="font-bold text-lg text-white mt-1 block">₹1,650/sf</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200">
                <span className="text-[11px] uppercase font-bold text-[#5c677d] block">Luxury</span>
                <span className="font-bold text-lg text-[#0b162c] mt-1 block">₹2,150+/sf</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 text-xs text-[#5c677d]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0b162c]">
                <Clock className="w-4 h-4 text-[#c99a2c]" />
                {data.interiorTimeline}
              </span>
              <Link href="/pricing/calculator" className="font-bold text-[#c99a2c] hover:text-[#0b162c]">
                Calculate Cost →
              </Link>
            </div>
          </div>

          <div className="glass-card glass-shine rounded-3xl p-8 space-y-5">
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block">
              Construction Cost Details
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0b162c]">
              Turnkey House Construction
            </h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200">
                <span className="text-[11px] uppercase font-bold text-[#5c677d] block">Standard</span>
                <span className="font-bold text-lg text-[#0b162c] mt-1 block">₹1,650/sf</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#0b162c] text-white">
                <span className="text-[11px] uppercase font-bold text-[#f1b821] block">Premium</span>
                <span className="font-bold text-lg text-white mt-1 block">₹2,150/sf</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200">
                <span className="text-[11px] uppercase font-bold text-[#5c677d] block">Luxury</span>
                <span className="font-bold text-lg text-[#0b162c] mt-1 block">₹2,750+/sf</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 text-xs text-[#5c677d]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0b162c]">
                <Clock className="w-4 h-4 text-[#c99a2c]" />
                {data.constructionTimeline}
              </span>
              <Link href="/pricing/packages" className="font-bold text-[#c99a2c] hover:text-[#0b162c]">
                View Packages →
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Material Specifications (Visual + Expandable) */}
        <section className="glass-card rounded-3xl p-8 md:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-1">
                Certified Brands
              </span>
              <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
                Material Specifications
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSpecsOpen(!specsOpen)}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#0b162c] px-4 py-2 rounded-full border border-slate-300 bg-white/70"
            >
              <span>{specsOpen ? 'Hide Technical Specs' : 'View Technical Specs'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${specsOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {MATERIAL_SPECS.map((mat) => (
              <div key={mat.name} className="glass-card glass-shine rounded-2xl overflow-hidden">
                <div className="relative aspect-video bg-neutral-100">
                  <Image src={mat.img} alt={mat.name} fill sizes="260px" className="object-cover" />
                </div>
                <div className="p-4">
                  <span className="block text-sm font-bold text-[#0b162c]">{mat.name}</span>
                  <span className="text-xs text-[#5c677d] block mt-0.5">{mat.category}</span>
                </div>
              </div>
            ))}
          </div>

          {specsOpen && (
            <div className="p-6 rounded-2xl bg-white/80 border border-slate-200 text-xs text-[#5c677d] space-y-2">
              <p>• Timber &amp; Joinery: IS 710 Boiling Water Proof (BWP) calibrated plywood with German soft-close channels.</p>
              <p>• Civil Structure: Fe-550D ductile TMT rebar, UltraTech 53-grade cement, and machine-batched RCC.</p>
              <p>• Waterproofing &amp; Electrical: Dr. Fixit terrace/wet-area treatment and fire-retardant HRFR wiring.</p>
            </div>
          )}
        </section>

        {/* 6. Galaxy Interior 10 Commitments & Site Visit Process */}
        <section className="space-y-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-1">
              Execution Guarantees
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c] mb-6">
              Site Visit Process &amp; Commitments
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {SITE_VISIT_STEPS.map((st) => (
                <div key={st.step} className="glass-card glass-shine rounded-2xl p-6">
                  <span className="font-mono text-xs font-bold text-[#c99a2c] block mb-2">{st.step}</span>
                  <span className="font-bold text-sm text-[#0b162c] block">{st.title}</span>
                  <span className="text-xs text-[#5c677d] mt-1 block">{st.detail}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {COMMITMENTS.map((c) => (
                <span key={c} className="glass-card px-4 py-2 rounded-full text-xs font-semibold text-[#0b162c] inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#c99a2c]" />
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Client Testimonials */}
        <section>
          <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-1">
            Client Feedback
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c] mb-8">
            Reviews from {data.stateName}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.testimonials.map((t) => (
              <div key={t.name} className="glass-card glass-shine rounded-3xl p-8 space-y-4">
                <div className="flex gap-1 text-[#f1b821]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#0b162c] italic leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="pt-3 border-t border-slate-200/80">
                  <span className="font-bold text-sm text-[#0b162c] block">{t.name}</span>
                  <span className="text-xs text-[#5c677d]">{t.city} • {t.project}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 8. FAQs */}
        <section className="glass-card rounded-3xl p-8 space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0b162c] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200/80">
            {data.faqs.map((faq, idx) => (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left gap-4"
                >
                  <span className="font-bold text-sm sm:text-base text-[#0b162c]">{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-[#5c677d] shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <p className="text-xs sm:text-sm text-[#5c677d] mt-3 leading-relaxed">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 9. City Links & Final Call / WhatsApp Bar */}
        <section className="glass-dark glass-shine rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3">
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              Book a Site Visit in {data.cityFilter || data.stateName}
            </h2>
            <p className="text-xs text-white/75">
              Serving: {data.citiesCovered.join(' • ')}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+919631980881"
              className="glass-shine inline-flex items-center space-x-2 px-7 py-3.5 bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] text-xs uppercase tracking-widest font-bold rounded-full shadow-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Call Studio</span>
            </a>
            <a
              href="https://wa.me/919631980881"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-shine inline-flex items-center space-x-2 px-7 py-3.5 bg-[#25D366] text-white text-xs uppercase tracking-widest font-bold rounded-full shadow-lg"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
