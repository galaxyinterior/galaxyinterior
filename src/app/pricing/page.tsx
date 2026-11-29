'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { calculateTurnkeyCost, calculateInteriorCost } from '@/lib/pricingEngine';

export default function PricingPage() {
  const [projectType, setProjectType] = useState<'interior' | 'turnkey'>('interior');
  const [area, setArea] = useState<number>(1500);
  const [packageTier, setPackageTier] = useState<'essential' | 'premium' | 'luxury'>('premium');
  const [termsOpen, setTermsOpen] = useState(false);

  const estimate = projectType === 'turnkey'
    ? calculateTurnkeyCost(area, packageTier)
    : calculateInteriorCost(area, packageTier);

  return (
    <div className="pt-24 pb-20 bg-[#f5f6f8] min-h-screen">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="py-12 border-b border-slate-200 text-center">
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
            Contractual Certainty
          </span>
          <h1 className="text-4xl md:text-6xl font-editorial font-normal text-[#0b162c]">
            Transparent pricing
          </h1>
        </div>

        {/* Interactive Estimator Box */}
        <div className="bg-white border border-slate-200 p-6 sm:p-10 my-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              {/* Type Switcher */}
              <div>
                <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-3">
                  Scope
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProjectType('interior')}
                    className={`py-3 px-4 text-sm font-semibold border text-center transition-colors ${
                      projectType === 'interior'
                        ? 'bg-[#0b162c] text-white border-[#0b162c]'
                        : 'bg-[#f5f6f8] text-[#0b162c] border-slate-200 hover:border-[#0b162c]'
                    }`}
                  >
                    Interior Design
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectType('turnkey')}
                    className={`py-3 px-4 text-sm font-semibold border text-center transition-colors ${
                      projectType === 'turnkey'
                        ? 'bg-[#0b162c] text-white border-[#0b162c]'
                        : 'bg-[#f5f6f8] text-[#0b162c] border-slate-200 hover:border-[#0b162c]'
                    }`}
                  >
                    Home Construction
                  </button>
                </div>
              </div>

              {/* Area */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold">
                    Built-up Area
                  </label>
                  <span className="font-mono text-sm font-semibold text-[#0b162c]">
                    {area.toLocaleString()} sq.ft.
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={6000}
                  step={50}
                  value={area}
                  onChange={(e) => setArea(Number(e.target.value))}
                  className="w-full accent-[#0b162c] h-1.5 bg-slate-200 cursor-pointer"
                />
              </div>

              {/* Tier */}
              <div>
                <label className="text-xs uppercase tracking-wider text-[#5c677d] font-semibold block mb-3">
                  Finish Tier
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['essential', 'premium', 'luxury'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setPackageTier(tier)}
                      className={`py-2.5 px-3 text-xs uppercase tracking-wider font-semibold border text-center capitalize transition-colors ${
                        packageTier === tier
                          ? 'bg-[#0b162c] text-[#f1b821] border-[#0b162c]'
                          : 'bg-[#f5f6f8] text-[#0b162c] border-slate-200 hover:border-[#0b162c]'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Total Cost Display */}
            <div className="lg:col-span-5 bg-[#0b162c] text-white p-8 text-center space-y-4 shadow-xl">
              <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block">
                Estimated Investment
              </span>
              <div className="text-3xl sm:text-4xl font-editorial font-normal text-white">
                ₹{((estimate.minTotal + estimate.maxTotal) / 2).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </div>
              <p className="text-xs text-white/60 font-mono">
                Range: ₹{estimate.minTotal.toLocaleString('en-IN')} - ₹{estimate.maxTotal.toLocaleString('en-IN')}
              </p>

              <div className="pt-3 space-y-2">
                <Link
                  href="/#inquire"
                  className="inline-flex items-center justify-center space-x-2 w-full py-3.5 bg-[#f1b821] text-[#0b162c] text-xs uppercase tracking-widest font-bold hover:bg-[#fcd34d] transition-colors"
                >
                  <span>Request Official Quotation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/pricing/packages"
                  className="inline-block text-xs uppercase tracking-wider font-bold text-[#f1b821] hover:text-white pt-2 transition-colors"
                >
                  View Package Specifications →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Specifications & Terms */}
        <div className="bg-white border border-slate-200 mb-12 shadow-sm">
          <button
            onClick={() => setTermsOpen(!termsOpen)}
            className="w-full p-6 flex items-center justify-between text-left"
          >
            <span className="font-editorial text-xl text-[#0b162c]">
              Pricing terms &amp; contractual guarantees
            </span>
            <ChevronDown className={`w-5 h-5 text-[#5c677d] transition-transform ${termsOpen ? 'rotate-180' : ''}`} />
          </button>
          {termsOpen && (
            <div className="px-6 pb-6 pt-2 border-t border-slate-200 text-xs text-[#5c677d] space-y-2">
              <p>• Zero Price Escalation: Signed Master BOQ locks material rates before site work begins.</p>
              <p>• Milestone-Based Escrow: Payments divided into stages with photographic sign-off.</p>
              <p>• Brands Certified: 100% CenturyPly Club Prime, UltraTech Super, and Tata Tiscon steel.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
