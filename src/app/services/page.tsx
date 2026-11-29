'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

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

export default function ServicesPage() {
  return (
    <div className="pt-24 pb-20 bg-[#f5f6f8] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="py-12 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-6xl font-editorial font-normal text-[#0b162c]">
              Our disciplines
            </h1>
          </div>
          <Link
            href="/#inquire"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-[#f1b821] hover:text-[#0b162c]"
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
              className="group block bg-white border border-slate-200 hover:border-[#f1b821] transition-all overflow-hidden"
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
                  <h2 className="font-editorial text-2xl text-[#0b162c] group-hover:text-[#f1b821] transition-colors">
                    {srv.title}
                  </h2>
                  <span className="text-xs text-[#5c677d] block mt-1">
                    {srv.category}
                  </span>
                </div>
                <div className="w-8 h-8 border border-slate-200 flex items-center justify-center text-[#0b162c] group-hover:bg-[#0b162c] group-hover:text-[#f1b821] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
