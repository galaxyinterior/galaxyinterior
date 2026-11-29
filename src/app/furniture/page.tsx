'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  category: 'furniture' | 'decor' | 'electrical';
  price: string;
  finish: string;
  image: string;
}

const PRODUCTS: Product[] = [
  // Furniture
  { id: '1', name: 'Curved Lounge Sofa', category: 'furniture', price: '₹78,000', finish: 'Bouclé Wool', image: '/generated/fur_sofa_1776429564185.png' },
  { id: '2', name: 'Executive Walnut Desk', category: 'furniture', price: '₹62,000', finish: 'Natural Walnut', image: '/generated/fur_desk_1776429583007.png' },
  { id: '3', name: 'Ergonomic Studio Chair', category: 'furniture', price: '₹28,500', finish: 'Italian Leather', image: '/generated/fur_office_chair_1776429602527.png' },
  { id: '4', name: 'Marble Top Dining Table', category: 'furniture', price: '₹95,000', finish: 'Imported Botticino', image: '/generated/fur_dining_1776429623340.png' },
  { id: '5', name: 'Floating Bed Platform', category: 'furniture', price: '₹84,000', finish: 'Fluted Timber', image: '/generated/fur_bed_1776429722037.png' },
  { id: '6', name: 'Conference Boardroom Suite', category: 'furniture', price: '₹1,45,000', finish: 'Smoked Oak', image: '/generated/fur_conference_1776429640881.png' },
  { id: '7', name: 'Fluted Storage Credenza', category: 'furniture', price: '₹52,000', finish: 'Matte PU Shutter', image: '/generated/fur_cabinet_1776429659139.png' },
  { id: '8', name: 'Sculptural Visitor Armchair', category: 'furniture', price: '₹34,000', finish: 'Velvet Fabric', image: '/generated/fur_visitor_chair_1776429706114.png' },
  // Home Decor
  { id: '9', name: 'Acoustic Fluted Wall Slat', category: 'decor', price: '₹14,500 / sq.m', finish: 'Natural White Oak', image: '/generated/inspiration_wall_panelling.jpg' },
  { id: '10', name: 'Textured Botticino Slab', category: 'decor', price: '₹24,000', finish: 'Honed Italian Marble', image: '/generated/fac_tiles_flooring.png' },
  // Electrical & Smart Lighting
  { id: '11', name: 'Recessed Magnetic COB Track', category: 'electrical', price: '₹18,500 / set', finish: 'Matte Black Aluminum', image: '/generated/fac_false_ceiling.png' },
  { id: '12', name: 'Warm Architectural Pendant', category: 'electrical', price: '₹12,800', finish: 'Brushed Brass & Glass', image: '/generated/inspiration_false_ceiling.jpg' },
];

const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'decor', label: 'Home Decor' },
  { id: 'electrical', label: 'Electrical & Lighting' },
];

export default function FurnitureShopPage() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="pt-24 pb-20 bg-[#f5f6f8] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="py-12 border-b border-slate-200 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
              Catalog
            </span>
            <h1 className="text-4xl md:text-6xl font-editorial font-normal text-[#0b162c]">
              Galaxy Shop
            </h1>
            <p className="text-xs text-[#5c677d] font-mono uppercase tracking-wider mt-2">
              Curated Furniture, Home Decor &amp; Architectural Electricals
            </p>
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-semibold border transition-colors whitespace-nowrap ${
                  filter === cat.id
                    ? 'bg-[#0b162c] text-[#f1b821] border-[#0b162c]'
                    : 'bg-white text-[#5c677d] border-slate-200 hover:border-[#0b162c]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
          {filtered.map((prod) => (
            <div key={prod.id} className="bg-white border border-slate-200 overflow-hidden flex flex-col justify-between group shadow-sm hover:shadow-md transition-shadow">
              <div>
                <div className="relative aspect-[4/3] w-full bg-neutral-100 overflow-hidden">
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] uppercase tracking-wider text-[#f1b821] font-bold block">
                    {prod.category}
                  </span>
                  <h2 className="font-editorial text-xl text-[#0b162c] mt-0.5 truncate">{prod.name}</h2>
                  <span className="text-xs text-[#5c677d] block mt-0.5">{prod.finish}</span>
                  <span className="font-mono text-sm font-semibold text-[#0b162c] block mt-2">
                    {prod.price}
                  </span>
                </div>
              </div>

              <div className="p-4 pt-0">
                <Link
                  href="/#inquire"
                  className="block w-full py-2.5 text-center text-xs uppercase tracking-wider font-bold border border-[#0b162c] text-[#0b162c] hover:bg-[#0b162c] hover:text-[#f1b821] transition-colors"
                >
                  Order / Enquire
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
