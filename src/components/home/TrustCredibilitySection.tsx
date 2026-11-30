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

export default function TrustCredibilitySection() {
  return (
    <section className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Verified Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pb-16 border-b border-slate-200">
          {METRICS.map((metric) => (
            <div key={metric.label} className="text-center">
              <span className="block font-bold text-4xl sm:text-5xl md:text-6xl text-[#0b162c]">
                {metric.value}
              </span>
              <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold mt-2 block">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* Customer Review Excerpts */}
        <div className="pt-16 pb-16 border-b border-slate-200">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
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
                className="p-8 bg-[#f5f6f8] border border-slate-200 flex flex-col justify-between shadow-sm"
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
