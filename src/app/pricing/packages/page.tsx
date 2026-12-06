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
    <div className="relative pt-24 pb-20 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] min-h-screen overflow-hidden">
      <div className="absolute -top-24 left-1/3 w-96 h-96 bg-[#f1b821]/14 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200/80 text-center">
          <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
            Specifications &amp; Rates
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-[#0b162c]">
            Turnkey packages
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`glass-shine rounded-3xl p-8 flex flex-col justify-between transition-all hover:-translate-y-1 ${
                pkg.featured
                  ? 'glass-dark text-white ring-2 ring-[#f1b821]'
                  : 'glass-card'
              }`}
            >
              <div>
                <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
                  {pkg.name} Tier
                </span>
                <div className={`font-bold text-3xl md:text-4xl mb-2 ${pkg.featured ? 'text-gold-gradient' : 'text-[#0b162c]'}`}>
                  {pkg.rate}
                </div>
                <p className={`text-xs mb-6 ${pkg.featured ? 'text-white/75' : 'text-[#5c677d]'}`}>
                  {pkg.desc}
                </p>

                <div className={`space-y-3 pt-4 border-t ${pkg.featured ? 'border-white/15' : 'border-slate-200'}`}>
                  {pkg.specs.map((s) => (
                    <div key={s} className={`flex items-start space-x-2.5 text-xs ${pkg.featured ? 'text-white/90' : 'text-[#0b162c]'}`}>
                      <Check className="w-4 h-4 text-[#f1b821] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`pt-8 mt-8 border-t ${pkg.featured ? 'border-white/15' : 'border-slate-200'}`}>
                <Link
                  href="/#inquire"
                  className={`glass-shine block w-full py-3.5 text-center text-xs uppercase tracking-widest font-bold rounded-full transition-all hover:scale-[1.02] ${
                    pkg.featured
                      ? 'bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] shadow-[0_8px_24px_rgba(241,184,33,0.35)]'
                      : 'border border-[#0b162c] text-[#0b162c] hover:bg-[#0b162c] hover:text-[#f1b821]'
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
