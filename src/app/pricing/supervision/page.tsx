'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';

const TIERS = [
  {
    name: 'Standard Audit',
    rate: '₹15 / sq.ft.',
    desc: 'Weekly milestone civil inspections & quality sign-offs.',
    points: [
      'RCC Column & Beam Steel Binding Check',
      'Concrete Slump Test & Batching Audit',
      'Brickwork Alignment & Plumb Line Check',
      'Bi-weekly Photographic Inspection Report'
    ]
  },
  {
    name: 'Resident Engineer',
    rate: '₹35 / sq.ft.',
    featured: true,
    desc: 'Daily on-site engineering supervision and vendor coordination.',
    points: [
      'Full-time On-site Resident Civil Engineer',
      'Daily Steel, Cement & Aggregate Testing Logs',
      'MEP Concealment & Pressure Leak Checks',
      'Vastu Layout Compliance Verification',
      'Contractor Billing Verification & BOQ Audit'
    ]
  }
];

export default function SupervisionPage() {
  return (
    <div className="relative pt-24 pb-20 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] min-h-screen overflow-hidden">
      <div className="absolute -top-24 right-1/3 w-96 h-96 bg-[#f1b821]/14 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200/80 text-center">
          <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
            Quality Assurance
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-[#0b162c]">
            Site supervision
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`glass-shine rounded-3xl p-8 flex flex-col justify-between transition-all hover:-translate-y-1 ${
                tier.featured ? 'glass-dark text-white ring-2 ring-[#f1b821]' : 'glass-card'
              }`}
            >
              <div>
                <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
                  {tier.name}
                </span>
                <div className={`font-bold text-3xl md:text-4xl mb-2 ${tier.featured ? 'text-gold-gradient' : 'text-[#0b162c]'}`}>
                  {tier.rate}
                </div>
                <p className={`text-xs mb-6 ${tier.featured ? 'text-white/75' : 'text-[#5c677d]'}`}>{tier.desc}</p>

                <div className={`space-y-3 pt-4 border-t ${tier.featured ? 'border-white/15' : 'border-slate-200'}`}>
                  {tier.points.map((pt) => (
                    <div key={pt} className={`flex items-start space-x-2.5 text-xs ${tier.featured ? 'text-white/90' : 'text-[#0b162c]'}`}>
                      <Check className="w-4 h-4 text-[#f1b821] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`pt-8 mt-8 border-t ${tier.featured ? 'border-white/15' : 'border-slate-200'}`}>
                <Link
                  href="/#inquire"
                  className={`glass-shine block w-full py-3.5 text-center text-xs uppercase tracking-widest font-bold rounded-full transition-all hover:scale-[1.02] ${
                    tier.featured
                      ? 'bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c]'
                      : 'bg-[#0b162c] text-[#f1b821] hover:bg-[#162442]'
                  }`}
                >
                  Book Site Audit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
