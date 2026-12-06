"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, User } from 'lucide-react';
import Image from 'next/image';
import { Logo } from '@/components/ui/Logo';
import { useAuth } from '@/contexts/AuthContext';

const SERVICE_ITEMS = [
  { 
    title: "Interior Design", 
    link: "/services/interior-project", 
    img: "/services/service_interior_1787300041689.jpg" 
  },
  { 
    title: "Construction", 
    link: "/services/construction-project", 
    img: "/services/service_construction_1787300029220.jpg" 
  },
  { 
    title: "Architectural Design", 
    link: "/services/design-facilities", 
    img: "/services/service_design_1787300013035.jpg" 
  },
  { 
    title: "Turnkey Projects", 
    link: "/services/turnkey-project", 
    img: "/services/service_turnkey_1787300070398.jpg" 
  },
  { 
    title: "Renovation", 
    link: "/services/renovation-project", 
    img: "/services/service_renovation_1787300085173.jpg" 
  }
];

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLinkActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0b162c]/80 backdrop-blur-xl border-b border-white/15 shadow-[0_12px_35px_-10px_rgba(4,9,20,0.65)] py-3.5 text-white' 
          : 'bg-[#0b162c]/72 backdrop-blur-lg border-b border-white/10 shadow-[0_4px_24px_-6px_rgba(4,9,20,0.35)] py-4 md:py-5 text-white'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="inline-block transition-opacity hover:opacity-90">
          <Logo className="h-9 md:h-10 w-auto" />
        </Link>

        {/* Desktop Primary Navigation */}
        <nav className="hidden lg:flex items-center space-x-9 text-sm font-medium tracking-normal text-white/90">
          {/* Projects with Hover Sub-Nested Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <Link 
              href="/projects" 
              className={`flex items-center space-x-1.5 py-2 transition-colors ${
                isLinkActive('/projects') ? 'text-[#f1b821] font-semibold' : 'hover:text-[#f1b821]'
              }`}
            >
              <span>Projects</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${projectsOpen ? 'rotate-180 text-[#f1b821]' : 'text-white/60'}`} />
            </Link>

            {/* Nested Mega Menu for Projects */}
            {projectsOpen && (
              <div className="absolute top-full -left-6 w-[560px] glass-dark p-5 rounded-2xl transition-all text-white">
                <div className="grid grid-cols-2 gap-6">
                  {/* Option 1: Interior */}
                  <div className="space-y-3">
                    <Link
                      href="/projects?type=interior"
                      onClick={() => setProjectsOpen(false)}
                      className="group block pb-2 border-b border-white/10"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-white/5 mb-2.5 border border-white/10">
                        <Image
                          src="/services/service_interior_1787300041689.jpg"
                          alt="Interior Projects"
                          fill
                          sizes="260px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span className="font-bold text-lg text-white group-hover:text-[#f1b821] transition-colors font-medium">
                        Interior
                      </span>
                    </Link>

                    {/* Sub-nested links */}
                    <div className="flex flex-col space-y-1.5 pl-1">
                      <Link
                        href="/projects?type=interior&scope=residential"
                        onClick={() => setProjectsOpen(false)}
                        className="text-xs text-white/70 hover:text-[#f1b821] hover:translate-x-1 transition-all py-1"
                      >
                        • Residential Interior
                      </Link>
                      <Link
                        href="/projects?type=interior&scope=commercial"
                        onClick={() => setProjectsOpen(false)}
                        className="text-xs text-white/70 hover:text-[#f1b821] hover:translate-x-1 transition-all py-1"
                      >
                        • Commercial Interior
                      </Link>
                    </div>
                  </div>

                  {/* Option 2: Construction */}
                  <div className="space-y-3">
                    <Link
                      href="/projects?type=construction"
                      onClick={() => setProjectsOpen(false)}
                      className="group block pb-2 border-b border-white/10"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-white/5 mb-2.5 border border-white/10">
                        <Image
                          src="/services/service_construction_1787300029220.jpg"
                          alt="Construction Projects"
                          fill
                          sizes="260px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <span className="font-bold text-lg text-white group-hover:text-[#f1b821] transition-colors font-medium">
                        Construction
                      </span>
                    </Link>

                    {/* Sub-nested links */}
                    <div className="flex flex-col space-y-1.5 pl-1">
                      <Link
                        href="/projects?type=construction&scope=residential"
                        onClick={() => setProjectsOpen(false)}
                        className="text-xs text-white/70 hover:text-[#f1b821] hover:translate-x-1 transition-all py-1"
                      >
                        • Residential Civil Build
                      </Link>
                      <Link
                        href="/projects?type=construction&scope=commercial"
                        onClick={() => setProjectsOpen(false)}
                        className="text-xs text-white/70 hover:text-[#f1b821] hover:translate-x-1 transition-all py-1"
                      >
                        • Commercial Civil Build
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Footer link to all */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-white/50 font-mono uppercase tracking-wider">
                    Full Portfolio Catalog
                  </span>
                  <Link
                    href="/projects"
                    onClick={() => setProjectsOpen(false)}
                    className="text-xs uppercase tracking-widest text-[#f1b821] hover:text-white font-semibold transition-colors"
                  >
                    View All Projects →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Services with Visual Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button 
              className={`flex items-center space-x-1.5 py-2 transition-colors ${
                isLinkActive('/services') ? 'text-[#f1b821] font-semibold' : 'hover:text-[#f1b821]'
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-[#f1b821]' : 'text-white/60'}`} />
            </button>

            {/* Visual Thumbnail Menu */}
            {servicesOpen && (
              <div className="absolute top-full -left-6 w-[560px] glass-dark p-4 rounded-2xl grid grid-cols-2 gap-3 transition-all text-white">
                {SERVICE_ITEMS.map((item) => (
                  <Link
                    key={item.link}
                    href={item.link}
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center space-x-3.5 p-2.5 rounded-xl hover:bg-white/10 transition-all group glass-shine"
                  >
                    <div className="relative w-16 h-12 bg-white/5 overflow-hidden shrink-0 border border-white/10">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        sizes="64px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div>
                      <span className="block text-sm font-medium text-white group-hover:text-[#f1b821] transition-colors">
                        {item.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link 
            href="/furniture" 
            className={`transition-colors ${isLinkActive('/furniture') ? 'text-[#f1b821] font-semibold' : 'hover:text-[#f1b821]'}`}
          >
            Shop
          </Link>

          <Link 
            href="/gallery" 
            className={`transition-colors ${isLinkActive('/gallery') ? 'text-[#f1b821] font-semibold' : 'hover:text-[#f1b821]'}`}
          >
            Design Ideas
          </Link>

          <Link 
            href="/pricing" 
            className={`transition-colors ${isLinkActive('/pricing') ? 'text-[#f1b821] font-semibold' : 'hover:text-[#f1b821]'}`}
          >
            Pricing
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-5">
          <Link
            href="/#inquire"
            className="glass-shine px-6 py-2.5 text-xs uppercase tracking-wider font-bold text-[#0b162c] bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] hover:shadow-[0_0_24px_rgba(241,184,33,0.5)] rounded-full transition-all hover:scale-105"
          >
            Get a Quote
          </Link>

          <Link
            href={user ? "/dashboard" : "/login"}
            className="w-10 h-10 glass-pill rounded-full flex items-center justify-center text-white hover:border-[#f1b821] hover:text-[#f1b821] transition-all hover:scale-105"
            title={user ? "Dashboard" : "Client Portal"}
          >
            <User className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center space-x-3 lg:hidden">
          <Link
            href={user ? "/dashboard" : "/login"}
            className="w-9 h-9 border border-white/20 rounded-full flex items-center justify-center text-white"
          >
            <User className="w-4 h-4" />
          </Link>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-10 h-10 border border-white/20 rounded-xl flex items-center justify-center text-white"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0b162c] border-b border-white/10 px-6 py-6 space-y-5 max-h-[85vh] overflow-y-auto text-white">
          {/* Projects Expandable Group */}
          <div className="space-y-2 pb-4 border-b border-white/10">
            <button
              onClick={() => setMobileProjectsOpen(!mobileProjectsOpen)}
              className="w-full flex items-center justify-between text-left text-sm font-semibold text-white py-1"
            >
              <span>Projects</span>
              <ChevronDown className={`w-4 h-4 text-[#f1b821] transition-transform ${mobileProjectsOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileProjectsOpen && (
              <div className="pl-2 pt-2 space-y-4">
                <div className="space-y-1.5">
                  <Link
                    href="/projects?type=interior"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block font-medium text-xs text-[#f1b821] uppercase tracking-wider"
                  >
                    Interior
                  </Link>
                  <div className="pl-2 space-y-1 text-xs text-white/70">
                    <Link
                      href="/projects?type=interior&scope=residential"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-0.5 hover:text-white"
                    >
                      • Residential
                    </Link>
                    <Link
                      href="/projects?type=interior&scope=commercial"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-0.5 hover:text-white"
                    >
                      • Commercial
                    </Link>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Link
                    href="/projects?type=construction"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block font-medium text-xs text-[#f1b821] uppercase tracking-wider"
                  >
                    Construction
                  </Link>
                  <div className="pl-2 space-y-1 text-xs text-white/70">
                    <Link
                      href="/projects?type=construction&scope=residential"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-0.5 hover:text-white"
                    >
                      • Residential
                    </Link>
                    <Link
                      href="/projects?type=construction&scope=commercial"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-0.5 hover:text-white"
                    >
                      • Commercial
                    </Link>
                  </div>
                </div>

                <Link
                  href="/projects"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-xs uppercase tracking-wider font-semibold text-[#f1b821] pt-1"
                >
                  View All Projects →
                </Link>
              </div>
            )}
          </div>

          {/* Services Group */}
          <div className="space-y-3 pb-4 border-b border-white/10">
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between text-left text-sm font-semibold text-white py-1"
            >
              <span>Services</span>
              <ChevronDown className={`w-4 h-4 text-[#f1b821] transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileServicesOpen && (
              <div className="grid grid-cols-2 gap-2 pt-2">
                {SERVICE_ITEMS.map((item) => (
                  <Link
                    key={item.link}
                    href={item.link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-2.5 p-2 bg-white/5 border border-white/10"
                  >
                    <div className="relative w-10 h-8 shrink-0 bg-white/5">
                      <Image src={item.img} alt={item.title} fill sizes="40px" className="object-cover" />
                    </div>
                    <span className="text-xs font-medium text-white truncate">{item.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col space-y-3 text-base font-medium text-white">
            <Link 
              href="/furniture" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-[#f1b821]"
            >
              Shop
            </Link>
            <Link 
              href="/gallery" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-[#f1b821]"
            >
              Design Ideas
            </Link>
            <Link 
              href="/pricing" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-[#f1b821]"
            >
              Pricing
            </Link>
            <Link 
              href="/about" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-[#f1b821]"
            >
              About
            </Link>
            <Link 
              href="/reviews" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-[#f1b821]"
            >
              Reviews
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-1 hover:text-[#f1b821]"
            >
              Contact
            </Link>
          </div>

          <div className="pt-2">
            <Link
              href="/#inquire"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full py-3 text-center text-xs uppercase tracking-wider font-bold text-[#0b162c] bg-[#f1b821]"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
