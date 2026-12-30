'use client';

import { Star } from 'lucide-react';

const REVIEWS = [
  {
    author: 'Rajesh Verma',
    location: 'Ranchi',
    excerpt: 'Executed our 4BHK interior exactly to the 3D visual designs. Clean finishing and zero hidden charges.',
    rating: 5
  },
  {
    author: 'Dr. S. Mukherjee',
    location: 'Kolkata',
    excerpt: 'Turnkey villa construction completed on schedule with reliable civil quality and clear material specs.',
    rating: 5
  },
  {
    author: 'Anand Kumar',
    location: 'Patna',
    excerpt: 'The modular kitchen joinery and false ceiling craftsmanship were delivered with exceptional precision.',
    rating: 5
  }
];

const METRICS = [
  { value: '350+', label: 'Completed Homes' },
  { value: '11', label: 'Regional Hubs' },
  { value: '100%', label: 'BOQ Transparency' },
  { value: '10 Yr', label: 'Warranty' },
];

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

export default function TrustCredibilitySection() {
  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-white via-[#f8fafc] to-white border-t border-slate-200/80 overflow-hidden">
      <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-[#f1b821]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Verified Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pb-12 border-b border-slate-200/80">
          {METRICS.map((metric) => (
            <div key={metric.label} className="glass-card glass-shine rounded-2xl p-6 text-center hover:-translate-y-1">
              <span className="block font-bold text-4xl sm:text-5xl md:text-6xl text-[#0b162c]">
                {metric.value}
              </span>
              <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold mt-2 block">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Galaxy Interior Commitments */}
        <div className="py-12 border-b border-slate-200/80">
          <div className="text-center mb-6">
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block">
              Our Execution Standards
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {COMMITMENTS.map((item) => (
              <span
                key={item}
                className="glass-card glass-shine px-4 py-2 rounded-full text-xs font-semibold text-[#0b162c]"
              >
                ✓ {item}
              </span>
            ))}
          </div>
        </div>

        {/* Customer Review Excerpts */}
        <div className="pt-16 pb-16 border-b border-slate-200/80">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
              Verified Testimonials
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0b162c]">
              Client experiences
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev) => (
              <div
                key={rev.author}
                className="glass-card glass-shine p-8 rounded-3xl flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center space-x-1 mb-4 text-[#f1b821]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#0b162c] italic leading-relaxed">
                    &ldquo;{rev.excerpt}&rdquo;
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-200">
                  <span className="block text-sm font-bold text-[#0b162c]">
                    {rev.author}
                  </span>
                  <span className="text-xs text-[#5c677d]">
                    {rev.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trusted Brand Partners */}
        <div className="pt-14">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-[#5c677d] font-bold block">
              Certified Brand Partners &amp; Direct Materials
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-80 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="h-8 flex items-center font-bold text-lg text-slate-700 tracking-wider">
              CENTURYPLY
            </div>
            <div className="h-8 flex items-center font-bold text-lg text-slate-700 tracking-wider">
              ULTRATECH
            </div>
            <div className="h-8 flex items-center font-bold text-lg text-slate-700 tracking-wider">
              HAVELLS
            </div>
            <div className="h-8 flex items-center font-bold text-lg text-slate-700 tracking-wider">
              KAJARIA
            </div>
            <div className="h-8 flex items-center font-bold text-lg text-slate-700 tracking-wider">
              GODREJ
            </div>
            <div className="h-8 flex items-center font-bold text-lg text-slate-700 tracking-wider">
              GREENPLY
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
