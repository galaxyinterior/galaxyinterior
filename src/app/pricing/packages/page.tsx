'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';

const PACKAGES = [
  {
    name: 'Essential',
    rate: '₹1,750 / sq.ft.',
    desc: 'Core civil and functional interior package.',
    specs: [
      'RCC Structure with Fe-500 Steel',
      'UltraTech Cement & First-Class Red Bricks',
      'Century Commercial Plywood Joinery',
      'Concealed Finolex Wiring & Anchor Switches',
      'Vitrified Tile Flooring (2x2 ft)',
      'Asian Paints Tractor Emulsion'
    ]
  },
  {
    name: 'Premium',
    featured: true,
    rate: '₹2,250 / sq.ft.',
    desc: 'Enhanced architectural finishes and marine-grade woodwork.',
    specs: [
      'RCC Frame with Tata Tiscon Fe-550D TMT',
      'CenturyPly Club Prime BWP 710 Marine Ply',
      'Hettich Concealed Soft-Close Fittings',
      'Granite / Quartz Kitchen Waterfall Island',
      'Double-Glazed UPVC Sound-Insulated Windows',
      'Asian Paints Royale Luxury Interior Emulsion'
    ]
  },
  {
    name: 'Luxury',
    rate: '₹2,950 / sq.ft.',
    desc: 'High-end designer residence with bespoke imports.',
    specs: [
      'Custom Cantilevered Architectural Design',
      'Imported Italian Botticino Marble Flooring',
      'Häfele Hardware with Touch-to-Open Automation',
      'Fluted Wood Panelling & Cove Shadowline Ceilings',
      'Kohler / Jaquar Artize Premium Sanitaryware',
      'Smart Home Lighting & Sensor Integration'
    ]
  }
];

export default function PricingPackagesPage() {
  return (
    <div className="pt-24 pb-20 bg-[#f5f6f8] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200 text-center">
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
            Specifications &amp; Rates
          </span>
          <h1 className="text-4xl md:text-6xl font-editorial font-normal text-[#0b162c]">
            Turnkey packages
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`bg-white border p-8 flex flex-col justify-between shadow-sm transition-all ${
                pkg.featured
                  ? 'border-[#f1b821] ring-2 ring-[#f1b821]'
                  : 'border-slate-200 hover:border-[#0b162c]'
              }`}
            >
              <div>
                <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
                  {pkg.name} Tier
                </span>
                <div className="font-editorial text-3xl md:text-4xl text-[#0b162c] mb-2">
                  {pkg.rate}
                </div>
                <p className="text-xs text-[#5c677d] mb-6">
                  {pkg.desc}
                </p>

                <div className="space-y-3 pt-4 border-t border-slate-200">
                  {pkg.specs.map((s) => (
                    <div key={s} className="flex items-start space-x-2.5 text-xs text-[#0b162c]">
                      <Check className="w-4 h-4 text-[#f1b821] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-200">
                <Link
                  href="/#inquire"
                  className={`block w-full py-3 text-center text-xs uppercase tracking-widest font-bold transition-colors ${
                    pkg.featured
                      ? 'bg-[#f1b821] text-[#0b162c] hover:bg-[#fcd34d] shadow-sm'
                      : 'border border-[#0b162c] text-[#0b162c] hover:bg-[#0b162c] hover:text-white'
                  }`}
                >
                  Choose {pkg.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
