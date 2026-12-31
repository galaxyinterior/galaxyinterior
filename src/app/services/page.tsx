'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Plus, Check, MessageSquare, Search } from 'lucide-react';

const SERVICES = [
  {
    title: 'Interior Design',
    category: 'Residences',
    link: '/services/interior-project',
    img: '/services/service_interior_1787300041689.jpg',
  },
  {
    title: 'Home Construction',
    category: 'Civil & Structural',
    link: '/services/construction-project',
    img: '/services/service_construction_1787300029220.jpg',
  },
  {
    title: 'Architectural Design',
    category: '2D & 3D Planning',
    link: '/services/design-facilities',
    img: '/services/service_design_1787300013035.jpg',
  },
  {
    title: 'Turnkey Projects',
    category: 'Complete Ownership',
    link: '/services/turnkey-project',
    img: '/services/service_turnkey_1787300070398.jpg',
  },
  {
    title: 'Renovation',
    category: 'Modernization',
    link: '/services/renovation-project',
    img: '/services/service_renovation_1787300085173.jpg',
  },
];

interface DesignServiceRate {
  id: string;
  name: string;
  category: 'House Design' | 'Building Consultant' | 'House Service';
  img: string;
  rates: number[];
}

const DESIGN_RATE_SERVICES: DesignServiceRate[] = [
  {
    id: '3d-interior-design',
    name: '3d Interior Design',
    category: 'House Design',
    img: '/generated/3d_interior_hero.png',
    rates: [25, 30, 35, 40],
  },
  {
    id: '2d-plan-naksha',
    name: '2d Plan ( नक्शा )',
    category: 'House Design',
    img: '/generated/2d_floor_plan.png',
    rates: [6, 9, 12],
  },
  {
    id: 'elevation',
    name: 'Elevation',
    category: 'House Design',
    img: '/generated/3d_elevation_hero.png',
    rates: [20, 25, 30, 35],
  },
  {
    id: 'interior-layout-plan',
    name: 'Interior Layout Plan',
    category: 'House Design',
    img: '/generated/2d_furniture_plan.png',
    rates: [7, 12, 17],
  },
];

export default function ServicesPage() {
  const [selectedRates, setSelectedRates] = useState<Record<string, number>>({});
  const [areaSqft, setAreaSqft] = useState<number>(1200);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleRate = (serviceId: string, rate: number) => {
    setSelectedRates((prev) => {
      if (prev[serviceId] === rate) {
        const next = { ...prev };
        delete next[serviceId];
        return next;
      }
      return { ...prev, [serviceId]: rate };
    });
  };

  const filteredRateServices = DESIGN_RATE_SERVICES.filter((srv) =>
    srv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedList = DESIGN_RATE_SERVICES.filter((s) => selectedRates[s.id] !== undefined).map((s) => ({
    name: s.name,
    rate: selectedRates[s.id],
    subtotal: selectedRates[s.id] * areaSqft,
  }));

  const totalEstimate = selectedList.reduce((sum, item) => sum + item.subtotal, 0);

  const whatsappSummary = encodeURIComponent(
    `Hello Galaxy Interior, I want to book House Design services for ${areaSqft} Sqft:\n` +
      selectedList.map((i) => `- ${i.name}: ₹${i.rate}/Sqft (₹${i.subtotal.toLocaleString('en-IN')})`).join('\n') +
      `\nTotal Estimate: ₹${totalEstimate.toLocaleString('en-IN')}`
  );

  return (
    <div className="relative pt-24 pb-20 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] min-h-screen overflow-hidden">
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#f1b821]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="py-12 border-b border-slate-200/80 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold text-[#0b162c]">
              Our disciplines
            </h1>
          </div>
          <Link
            href="/#inquire"
            className="glass-shine inline-flex items-center space-x-2 px-6 py-2.5 rounded-full bg-[#0b162c] text-[#f1b821] text-xs uppercase tracking-widest font-bold hover:bg-[#162442] transition-all"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Visual Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
          {SERVICES.map((srv) => (
            <Link
              key={srv.link}
              href={srv.link}
              className="glass-card glass-shine group block rounded-2xl overflow-hidden hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
                <Image
                  src={srv.img}
                  alt={srv.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-2xl text-[#0b162c] group-hover:text-[#c99a2c] transition-colors">
                    {srv.title}
                  </h2>
                  <span className="text-xs text-[#5c677d] block mt-1">
                    {srv.category}
                  </span>
                </div>
                <div className="w-9 h-9 border border-slate-200 rounded-full flex items-center justify-center text-[#0b162c] group-hover:bg-[#0b162c] group-hover:text-[#f1b821] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* House Design Rate Card Services */}
        <section className="pt-8 pb-12 border-t border-slate-200/80 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
                House Design • 4 Services
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0b162c]">
                2D, 3D &amp; Elevation Rate Cards
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#5c677d] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search service..."
                  className="pl-10 pr-4 py-2 glass-card rounded-full text-xs text-[#0b162c] focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2 glass-card px-4 py-1.5 rounded-full">
                <label className="text-xs font-bold text-[#5c677d]">Area (Sqft):</label>
                <input
                  type="number"
                  min={100}
                  step={50}
                  value={areaSqft}
                  onChange={(e) => setAreaSqft(Math.max(100, Number(e.target.value) || 100))}
                  className="w-20 bg-transparent text-xs font-mono font-bold text-[#0b162c] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredRateServices.map((service) => (
              <div key={service.id} className="glass-card rounded-3xl p-6 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-neutral-200 shrink-0 border border-slate-200">
                    <Image src={service.img} alt={service.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#c99a2c] font-bold block">
                      {service.category}
                    </span>
                    <h3 className="font-bold text-xl text-[#0b162c]">{service.name}</h3>
                  </div>
                </div>

                <div className="divide-y divide-slate-200/80 border-t border-slate-200/80">
                  {service.rates.map((rate) => {
                    const isAdded = selectedRates[service.id] === rate;
                    return (
                      <div key={rate} className="py-3 flex items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4">
                          <span className="font-bold text-lg text-[#0b162c] w-14">₹{rate}</span>
                          <span className="text-xs text-[#5c677d] font-medium">Sqft</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleRate(service.id, rate)}
                          className={`glass-shine inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                            isAdded
                              ? 'bg-[#0b162c] text-[#f1b821] shadow-sm'
                              : 'border border-[#c99a2c] text-[#c99a2c] hover:bg-[#f1b821] hover:text-[#0b162c] hover:border-[#f1b821]'
                          }`}
                        >
                          <span>{isAdded ? 'ADDED' : 'ADD'}</span>
                          {isAdded ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {selectedList.length > 0 && (
            <div className="glass-dark glass-shine rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block">
                  Selected House Design Estimate ({areaSqft.toLocaleString()} Sqft)
                </span>
                <div className="text-2xl sm:text-3xl font-bold text-gold-gradient mt-1">
                  ₹{totalEstimate.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-white/75 mt-1">
                  {selectedList.map((i) => `${i.name} (₹${i.rate}/Sqft)`).join(' • ')}
                </p>
              </div>
              <a
                href={`https://wa.me/919631980881?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-shine inline-flex items-center gap-2 px-7 py-3.5 bg-[#25D366] text-white text-xs uppercase tracking-wider font-bold rounded-full shadow-lg hover:scale-105 transition-all shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
