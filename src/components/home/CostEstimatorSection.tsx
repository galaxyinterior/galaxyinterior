'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { calculateTurnkeyCost, calculateInteriorCost } from '@/lib/pricingEngine';

export default function CostEstimatorSection() {
  const [projectType, setProjectType] = useState<'interior' | 'turnkey'>('interior');
  const [area, setArea] = useState<number>(1200);
  const [packageTier, setPackageTier] = useState<'essential' | 'premium' | 'luxury'>('premium');

  const estimate = projectType === 'turnkey' 
    ? calculateTurnkeyCost(area, packageTier)
    : calculateInteriorCost(area, packageTier);

  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-br from-[#eef2f7] via-[#f5f6f8] to-[#fdf8eb] border-t border-slate-200/80 overflow-hidden">
      <div className="absolute top-10 left-10 w-80 h-80 bg-[#f1b821]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#0b162c]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
            Instant Estimate
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0b162c]">
            How much will it cost?
          </h2>
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Options */}
            <div className="lg:col-span-7 space-y-7">
              {/* Project Type */}
              <div>
                <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-3">
                  Project Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProjectType('interior')}
                    className={`py-3 px-4 text-sm font-semibold rounded-2xl border text-center transition-all ${
                      projectType === 'interior'
                        ? 'bg-[#0b162c] text-white border-[#0b162c] shadow-sm'
                        : 'bg-[#f5f6f8] text-[#0b162c] border-slate-200 hover:border-[#0b162c]'
                    }`}
                  >
                    Interior Design
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectType('turnkey')}
                    className={`py-3 px-4 text-sm font-semibold rounded-2xl border text-center transition-all ${
                      projectType === 'turnkey'
                        ? 'bg-[#0b162c] text-white border-[#0b162c] shadow-sm'
                        : 'bg-[#f5f6f8] text-[#0b162c] border-slate-200 hover:border-[#0b162c]'
                    }`}
                  >
                    Home Construction
                  </button>
                </div>
              </div>

              {/* Area Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold">
                    Property Size
                  </label>
                  <span className="font-mono text-sm font-semibold text-[#0b162c]">
                    {area.toLocaleString()} sq.ft.
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={5000}
                  step={50}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full accent-[#0b162c] h-1.5 bg-slate-200 cursor-pointer"
                />
              </div>

              {/* Package Selection */}
              <div>
                <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-3">
                  Finish Level
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['essential', 'premium', 'luxury'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setPackageTier(tier)}
                      className={`py-2.5 px-3 text-xs uppercase tracking-wider font-bold rounded-2xl border text-center capitalize transition-all ${
                        packageTier === tier
                          ? 'bg-[#0b162c] text-[#f1b821] border-[#0b162c] shadow-sm'
                          : 'bg-[#f5f6f8] text-[#0b162c] border-slate-200 hover:border-[#0b162c]'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Prominent Estimated Price Card */}
            <div className="lg:col-span-5 glass-dark glass-shine text-white p-8 rounded-3xl text-center space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block">
                Estimated Investment
              </span>
              <div className="text-3xl sm:text-4xl font-bold text-gold-gradient">
                ₹{((estimate.minTotal + estimate.maxTotal) / 2).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
              <p className="text-xs text-white/70 font-mono">
                ₹{estimate.minTotal.toLocaleString('en-IN')} - ₹{estimate.maxTotal.toLocaleString('en-IN')}
              </p>

              <div className="pt-3">
                <Link
                  href="/pricing/calculator"
                  className="glass-shine inline-flex items-center justify-center space-x-2 w-full py-3.5 bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] text-xs uppercase tracking-widest font-bold rounded-full transition-all shadow-[0_8px_25px_rgba(241,184,33,0.35)] hover:shadow-[0_12px_32px_rgba(241,184,33,0.5)] hover:scale-105"
                >
                  <span>Detailed Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
