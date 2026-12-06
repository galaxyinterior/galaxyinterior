import { Star } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Rajesh Verma',
    city: 'Ranchi',
    project: '4BHK Residence Interior',
    text: 'Executed our residence interior exactly as previewed in the 3D designs. Zero deviations and impeccable joinery craftsmanship.',
    rating: 5,
    date: 'February 2024'
  },
  {
    name: 'Dr. S. Mukherjee',
    city: 'Kolkata',
    project: 'Turnkey Villa Construction',
    text: 'Civil structural quality was thoroughly supervised by their on-site engineer with regular concrete cube test reports. Exceptional professionalism.',
    rating: 5,
    date: 'January 2024'
  },
  {
    name: 'Anand Kumar',
    city: 'Patna',
    project: 'Duplex Modernization',
    text: 'The modular kitchen joinery, false ceiling, and acoustic timber panelling were delivered cleanly within our agreed BOQ budget.',
    rating: 5,
    date: 'November 2023'
  },
  {
    name: 'Priyanka Sharma',
    city: 'Bhagalpur',
    project: 'Complete Home Interior',
    text: 'Their itemised BOQ transparency gave us total peace of mind. Every material delivered matched the certified brand specifications.',
    rating: 5,
    date: 'October 2023'
  },
  {
    name: 'Amitabh Sen',
    city: 'Deoghar',
    project: 'Architectural Planning & Civil Build',
    text: 'From Vastu-compliant 2D plans to key handover, Galaxy Interior handled our entire home construction with precision.',
    rating: 5,
    date: 'August 2023'
  },
  {
    name: 'Vikash Poddar',
    city: 'Godda',
    project: 'Commercial Studio & Residence',
    text: 'Timely completion and excellent material finishes. The 3D render fidelity was remarkably close to the actual final result.',
    rating: 5,
    date: 'June 2023'
  }
];

export default function ReviewsPage() {
  return (
    <div className="relative pt-24 pb-20 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] min-h-screen overflow-hidden">
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#f1b821]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200/80 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-[#0b162c]">
            Client experiences
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
          {REVIEWS.map((rev) => (
            <div
              key={rev.name}
              className="glass-card glass-shine rounded-3xl p-8 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center space-x-1 mb-4 text-[#f1b821]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#0b162c] italic leading-relaxed">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200">
                <span className="block font-bold text-lg text-[#0b162c] font-medium">
                  {rev.name}
                </span>
                <span className="text-xs text-[#5c677d] block mt-0.5">
                  {rev.city} • {rev.project}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
