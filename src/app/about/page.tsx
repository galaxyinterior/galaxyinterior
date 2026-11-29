import Image from 'next/image';

const TEAM = [
  { name: 'Afzal Ansari', role: 'Founder & Managing Director', img: '/ceo.png' },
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
    <div className="pt-24 pb-20 bg-[#f5f6f8] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200">
          <h1 className="text-4xl md:text-6xl font-editorial font-normal text-[#0b162c]">
            About the studio
          </h1>
        </div>

        {/* Studio Photo & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-12 items-center">
          <div className="lg:col-span-7 relative aspect-[16/10] bg-neutral-200 border border-slate-200 overflow-hidden">
            <Image
              src="/about.jpeg"
              alt="Galaxy Interior Studio"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-editorial text-3xl md:text-4xl text-[#0b162c]">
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
        <div className="py-12 border-t border-slate-200">
          <h2 className="font-editorial text-2xl md:text-4xl text-[#0b162c] mb-8">
            Studio timeline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE.map((t) => (
              <div key={t.year} className="p-6 bg-white border border-slate-200">
                <span className="font-editorial text-2xl text-[#f1b821] block mb-2">{t.year}</span>
                <p className="text-xs text-[#0b162c] leading-relaxed">{t.event}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="py-12 border-t border-slate-200">
          <h2 className="font-editorial text-2xl md:text-4xl text-[#0b162c] mb-8">
            Leadership &amp; Engineering
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-white border border-slate-200 overflow-hidden">
                <div className="relative aspect-square w-full bg-neutral-100">
                  <Image src={member.img} alt={member.name} fill sizes="300px" className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-editorial text-xl text-[#0b162c]">{member.name}</h3>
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
