'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Phone, Mail } from 'lucide-react';

interface GeneralSettings {
  phone?: string;
  email?: string;
  address?: string;
}

export function Footer() {
  const [settings, setSettings] = useState<GeneralSettings | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const snap = await getDoc(doc(db, 'settings', 'general'));
        if (snap.exists()) {
          setSettings(snap.data() as GeneralSettings);
        }
      } catch (err) {
        console.error("Error loading footer settings:", err);
      }
    };
    fetchSettings();
  }, []);

  const phoneMain = settings?.phone || '+91 96319 80881';
  const email = settings?.email || 'contact@galaxyinteriorindia.com';

  return (
    <footer className="relative bg-gradient-to-b from-[#0b162c] to-[#070f1f] text-[#f5f6f8] border-t border-white/15 font-sans overflow-hidden">
      <div className="absolute -top-24 left-1/3 w-96 h-96 bg-[#f1b821]/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Profile */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <Logo className="h-9 w-auto" />
            </Link>
            <p className="text-white/70 text-sm max-w-sm font-normal leading-relaxed">
              Premium architecture, residential interiors and turnkey civil construction across Jharkhand, Bihar, and West Bengal.
            </p>
            <div className="pt-2 text-sm space-y-1.5 text-white/80">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#f1b821]" />
                <a href={`tel:${phoneMain.replace(/\s+/g, '')}`} className="hover:text-[#f1b821] transition-colors">
                  {phoneMain}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#f1b821]" />
                <a href={`mailto:${email}`} className="hover:text-[#f1b821] transition-colors">
                  {email}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#f1b821] font-semibold block">Services</span>
            <ul className="space-y-2 text-sm text-white/75">
              <li><Link href="/services/interior-project" className="hover:text-[#f1b821] transition-colors">Interior Design</Link></li>
              <li><Link href="/services/construction-project" className="hover:text-[#f1b821] transition-colors">Home Construction</Link></li>
              <li><Link href="/services/design-facilities" className="hover:text-[#f1b821] transition-colors">Architectural Design</Link></li>
              <li><Link href="/services/turnkey-project" className="hover:text-[#f1b821] transition-colors">Turnkey Projects</Link></li>
              <li><Link href="/services/renovation-project" className="hover:text-[#f1b821] transition-colors">Renovation</Link></li>
            </ul>
          </div>

          {/* Studio & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#f1b821] font-semibold block">Explore</span>
            <ul className="space-y-2 text-sm text-white/75">
              <li><Link href="/projects" className="hover:text-[#f1b821] transition-colors">Projects</Link></li>
              <li><Link href="/gallery" className="hover:text-[#f1b821] transition-colors">Design Ideas</Link></li>
              <li><Link href="/pricing" className="hover:text-[#f1b821] transition-colors">Pricing</Link></li>
              <li><Link href="/furniture" className="hover:text-[#f1b821] transition-colors">Shop</Link></li>
              <li><Link href="/about" className="hover:text-[#f1b821] transition-colors">About Studio</Link></li>
              <li><Link href="/reviews" className="hover:text-[#f1b821] transition-colors">Client Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-[#f1b821] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Locations */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#f1b821] font-semibold block">Jharkhand &amp; Bihar</span>
            <ul className="space-y-1.5 text-xs text-white/75">
              <li><Link href="/interior-designer-in-jharkhand" className="hover:text-[#f1b821] transition-colors">Interior Designer Jharkhand</Link></li>
              <li><Link href="/interior-designer-in-bihar" className="hover:text-[#f1b821] transition-colors">Interior Designer Bihar</Link></li>
              <li><Link href="/construction-company-in-jharkhand" className="hover:text-[#f1b821] transition-colors">Construction Jharkhand</Link></li>
              <li><Link href="/construction-company-in-bihar" className="hover:text-[#f1b821] transition-colors">Construction Bihar</Link></li>
              <li><Link href="/turnkey-projects-in-jharkhand" className="hover:text-[#f1b821] transition-colors">Turnkey Jharkhand</Link></li>
              <li><Link href="/turnkey-projects-in-bihar" className="hover:text-[#f1b821] transition-colors">Turnkey Bihar</Link></li>
              <li className="pt-1 text-white/60">
                <Link href="/locations/ranchi" className="hover:text-[#f1b821]">Ranchi</Link> •{' '}
                <Link href="/locations/godda" className="hover:text-[#f1b821]">Godda</Link> •{' '}
                <Link href="/locations/patna" className="hover:text-[#f1b821]">Patna</Link> •{' '}
                <Link href="/locations/bhagalpur" className="hover:text-[#f1b821]">Bhagalpur</Link> •{' '}
                <Link href="/locations/deoghar" className="hover:text-[#f1b821]">Deoghar</Link> •{' '}
                <Link href="/locations/banka" className="hover:text-[#f1b821]">Banka</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} Galaxy Interior India. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/pricing" className="hover:text-[#f1b821] transition-colors">Cost Estimator</Link>
            <Link href="/contact" className="hover:text-[#f1b821] transition-colors">Office Locations</Link>
            <Link href="/dashboard" className="hover:text-[#f1b821] transition-colors">Client Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
