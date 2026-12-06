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
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] overflow-hidden">
      {/* Subtle Ambient Color Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#f1b821]/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#0b162c]/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-10 md:mb-14">
          <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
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
              className="glass-shine group relative block aspect-[4/3] overflow-hidden bg-[#0b162c] border border-white/40 rounded-2xl shadow-[0_14px_35px_-10px_rgba(11,22,44,0.22)] hover:shadow-[0_24px_50px_-12px_rgba(11,22,44,0.35),0_0_25px_-5px_rgba(241,184,33,0.3)] hover:border-[#f1b821]/60 hover:-translate-y-1 transition-all duration-500"
            >
              <Image
                src={tile.image}
                alt={tile.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/30 to-transparent transition-opacity group-hover:opacity-95" />

              <div className="absolute inset-x-4 bottom-4 p-4 rounded-xl glass-dark flex items-center justify-between">
                <span className="text-lg md:text-xl font-bold text-white tracking-wide group-hover:text-[#f1b821] transition-colors">
                  {tile.title}
                </span>
                <div className="w-10 h-10 glass-pill rounded-full flex items-center justify-center text-white transition-all group-hover:bg-[#f1b821] group-hover:text-[#0b162c] group-hover:border-[#f1b821] group-hover:scale-110">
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
