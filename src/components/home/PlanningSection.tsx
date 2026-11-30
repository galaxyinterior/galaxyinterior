'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

const PLANNING_TILES = [
  {
    title: 'Home Interior',
    href: '/services/interior-project',
    image: '/services/service_interior_1787300041689.jpg',
  },
  {
    title: 'Home Construction',
    href: '/services/construction-project',
    image: '/services/service_construction_1787300029220.jpg',
  },
  {
    title: '2D & 3D Design',
    href: '/services/design-facilities',
    image: '/services/service_design_1787300013035.jpg',
  },
  {
    title: 'Renovation',
    href: '/services/renovation-project',
    image: '/services/service_renovation_1787300085173.jpg',
  },
  {
    title: 'Turnkey Projects',
    href: '/services/turnkey-project',
    image: '/services/service_turnkey_1787300070398.jpg',
  },
  {
    title: 'Furniture & Shop',
    href: '/furniture',
    image: '/generated/fur_sofa_1776429564185.png',
  },
];

export default function PlanningSection() {
  return (
    <section className="py-20 md:py-28 bg-[#f5f6f8]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-10 md:mb-14">
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
            Practice Disciplines
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#0b162c]">
            What are you planning?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PLANNING_TILES.map((tile) => (
            <Link
              key={tile.title}
              href={tile.href}
              className="group relative block aspect-[4/3] overflow-hidden bg-neutral-900 border border-slate-200 rounded-2xl shadow-sm hover:shadow-lg transition-all"
            >
              <Image
                src={tile.image}
                alt={tile.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/30 to-transparent transition-opacity group-hover:opacity-95" />

              <div className="absolute inset-0 p-6 md:p-8 flex items-end justify-between">
                <span className="text-xl md:text-2xl font-bold text-white tracking-wide group-hover:text-[#f1b821] transition-colors">
                  {tile.title}
                </span>
                <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center text-white transition-all group-hover:bg-[#f1b821] group-hover:text-[#0b162c] group-hover:border-[#f1b821]">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
