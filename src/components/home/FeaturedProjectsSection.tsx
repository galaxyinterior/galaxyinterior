'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PROJECTS_CATALOG } from '@/data/projectsCatalog';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'turnkey', label: 'Turnkey' },
  { id: 'interior', label: 'Interiors' },
  { id: 'architecture', label: 'Architecture' },
];

export default function FeaturedProjectsSection() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' 
    ? PROJECTS_CATALOG.slice(0, 6) 
    : PROJECTS_CATALOG.filter(p => p.category === filter).slice(0, 6);

  return (
    <section className="py-20 md:py-28 bg-white border-t border-slate-200">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
              Signature Works
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0b162c]">
              Featured projects
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`glass-shine px-4 py-2 text-xs uppercase tracking-wider font-bold rounded-full border transition-all ${
                  filter === cat.id
                    ? 'bg-[#0b162c] text-[#f1b821] border-[#0b162c] shadow-[0_8px_20px_-6px_rgba(11,22,44,0.4)]'
                    : 'glass-card text-[#5c677d] hover:text-[#0b162c]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="glass-card glass-shine group block p-3.5 rounded-3xl hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 rounded-2xl">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="pt-4 px-1.5 pb-1 flex items-baseline justify-between">
                <div>
                  <h3 className="font-bold text-xl text-[#0b162c] group-hover:text-[#c99a2c] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#5c677d] tracking-wide mt-1">
                    {project.location}
                  </p>
                </div>
                <span className="text-[11px] uppercase tracking-widest text-[#0b162c] bg-[#f1b821]/20 px-2.5 py-1 rounded-full font-bold shrink-0 ml-3">
                  {project.categoryLabel.split(' ')[0]}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/projects"
            className="glass-shine glass-card inline-flex items-center space-x-2 px-8 py-3.5 text-xs uppercase tracking-widest font-bold text-[#0b162c] hover:bg-[#0b162c] hover:text-white rounded-full transition-all hover:scale-105"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 text-[#f1b821]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
