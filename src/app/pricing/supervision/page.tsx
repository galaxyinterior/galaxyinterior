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
    <div className="pt-24 pb-20 bg-[#f5f6f8] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200 text-center">
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
            Quality Assurance
          </span>
          <h1 className="text-4xl md:text-6xl font-editorial font-normal text-[#0b162c]">
            Site supervision
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`bg-white border p-8 flex flex-col justify-between shadow-sm transition-all ${
                tier.featured ? 'border-[#f1b821] ring-2 ring-[#f1b821]' : 'border-slate-200'
              }`}
            >
              <div>
                <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
                  {tier.name}
                </span>
                <div className="font-editorial text-3xl md:text-4xl text-[#0b162c] mb-2">
                  {tier.rate}
                </div>
                <p className="text-xs text-[#5c677d] mb-6">{tier.desc}</p>

                <div className="space-y-3 pt-4 border-t border-slate-200">
                  {tier.points.map((pt) => (
                    <div key={pt} className="flex items-start space-x-2.5 text-xs text-[#0b162c]">
                      <Check className="w-4 h-4 text-[#f1b821] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-200">
                <Link
                  href="/#inquire"
                  className="block w-full py-3 text-center text-xs uppercase tracking-widest font-bold bg-[#0b162c] text-[#f1b821] hover:bg-[#162442] transition-colors"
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
