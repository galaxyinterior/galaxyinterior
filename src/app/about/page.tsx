import Image from 'next/image';

const TEAM = [
  { name: 'Shivashish Ranjan', role: 'Founder & Managing Director', img: '/ceo.png' },
  { name: 'Ar. Saurav Sinha', role: 'Principal Architect', img: '/generated/fur_office_chair_1776429602527.png' },
  { name: 'Er. R. K. Verma', role: 'Chief Structural Engineer', img: '/generated/furniture_office_chair.png' },
];

const TIMELINE = [
  { year: '2016', event: 'Founded in Bhagalpur with focused residential planning' },
  { year: '2019', event: 'Expanded turnkey civil construction across Jharkhand & Bihar' },
  { year: '2023', event: 'Crossed 300+ completed homes with 11 regional site offices' },
  { year: '2026', event: 'Integrated 4K photorealistic 3D visualization and Master BOQ guarantee' }
];

export default function AboutPage() {
  return (
    <div className="relative pt-24 pb-20 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] min-h-screen overflow-hidden">
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#f1b821]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200/80">
          <h1 className="text-4xl md:text-6xl font-bold text-[#0b162c]">
            About the studio
          </h1>
        </div>

        {/* Studio Photo & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-12 items-center">
          <div className="lg:col-span-7 glass-card glass-shine p-2.5 rounded-3xl">
            <div className="relative aspect-[16/10] bg-neutral-200 rounded-2xl overflow-hidden">
              <Image
                src="/about.jpeg"
                alt="Galaxy Interior Studio"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-5 glass-card rounded-3xl p-8 space-y-6">
            <h2 className="font-bold text-3xl md:text-4xl text-[#0b162c]">
              Crafting living sanctuaries across Eastern India.
            </h2>
            <p className="text-sm text-[#5c677d] leading-relaxed">
              Galaxy Interior is a full-service architecture, residential interior, and turnkey civil construction firm operating across Jharkhand, Bihar, and West Bengal.
            </p>
            <p className="text-sm text-[#5c677d] leading-relaxed">
              We eliminate ambiguity through 3D photorealistic visualization, itemised Master BOQ transparency, and resident site engineer supervision.
            </p>
          </div>
        </div>

        {/* Visual Timeline */}
        <div className="py-12 border-t border-slate-200/80">
          <h2 className="font-bold text-2xl md:text-4xl text-[#0b162c] mb-8">
            Studio timeline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((t) => (
              <div key={t.year} className="glass-card glass-shine p-6 rounded-2xl hover:-translate-y-1">
                <span className="font-bold text-2xl text-[#c99a2c] block mb-2">{t.year}</span>
                <p className="text-xs text-[#0b162c] leading-relaxed">{t.event}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="py-12 border-t border-slate-200/80">
          <h2 className="font-bold text-2xl md:text-4xl text-[#0b162c] mb-8">
            Leadership &amp; Engineering
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="glass-card glass-shine rounded-3xl overflow-hidden hover:-translate-y-1">
                <div className="relative aspect-square w-full bg-neutral-100">
                  <Image src={member.img} alt={member.name} fill sizes="300px" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-xl text-[#0b162c]">{member.name}</h3>
                  <span className="text-xs text-[#5c677d] mt-0.5 block">{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
