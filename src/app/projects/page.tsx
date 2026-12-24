'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Plus } from 'lucide-react';
import { ALL_PROJECTS_CATALOG, ProjectDetail } from '@/data/projectsCatalog';
import { fetchPublicPortfolioProjects } from '@/lib/portfolioProjects';
import { useAuth } from '@/contexts/AuthContext';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'concept', label: 'Concept Design' },
  { id: 'interior', label: 'Interior' },
  { id: 'construction', label: 'Construction' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
];

function ProjectsContent() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get('type');
  const scopeParam = searchParams.get('scope');
  const { profile } = useAuth();

  const [projects, setProjects] = useState<ProjectDetail[]>(ALL_PROJECTS_CATALOG);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchPublicPortfolioProjects().then((loaded) => {
      setProjects(loaded);
    });
  }, []);

  useEffect(() => {
    if (scopeParam) {
      setFilter(scopeParam);
    } else if (typeParam) {
      setFilter(typeParam);
    } else {
      setFilter('all');
    }
  }, [typeParam, scopeParam]);

  const filtered = projects.filter((project: ProjectDetail) => {
    if (filter === 'all') return true;
    if (filter === 'concept') return Boolean(project.isConceptDesign) || project.status === 'concept';
    if (filter === 'interior') return project.projectType === 'interior' || project.category === 'interior';
    if (filter === 'construction') return project.projectType === 'construction' || project.category === 'turnkey' || project.category === 'architecture';
    if (filter === 'residential') return project.scopeType === 'residential' || !project.scopeType;
    if (filter === 'commercial') return project.scopeType === 'commercial';
    return project.category === filter;
  });

  return (
    <div className="relative pt-24 pb-20 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] min-h-screen overflow-hidden">
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#f1b821]/12 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="py-12 border-b border-slate-200/80 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
              Portfolio &amp; Concepts
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-[#0b162c]">
              Landmark Projects
            </h1>
            {(typeParam || scopeParam) && (
              <p className="text-xs text-[#5c677d] font-mono uppercase tracking-wider mt-2">
                Filtering by: {typeParam ? `Type (${typeParam})` : ''} {scopeParam ? `• Scope (${scopeParam})` : ''}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {profile?.role === 'admin' && (
              <Link
                href="/admin/projects"
                className="glass-shine inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-[#f1b821] to-[#fcd34d] text-[#0b162c] text-xs uppercase tracking-wider font-bold rounded-full shadow-md hover:scale-105 transition-all shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Manage Projects</span>
              </Link>
            )}
            {/* Filter Pills */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`glass-shine px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full border transition-all whitespace-nowrap ${
                    filter === cat.id
                      ? 'bg-[#0b162c] text-[#f1b821] border-[#0b162c] shadow-sm'
                      : 'glass-card text-[#5c677d] hover:text-[#0b162c]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
          {filtered.length > 0 ? (
            filtered.map((project) => (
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
                  {(project.isConceptDesign || project.status === 'concept') && (
                    <span className="absolute top-3 left-3 glass-dark px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold text-[#f1b821]">
                      Concept Design
                    </span>
                  )}
                  {project.fileNo && (
                    <span className="absolute bottom-3 right-3 glass-pill px-2.5 py-1 rounded-full text-[10px] font-mono font-bold text-white bg-[#0b162c]/70">
                      {project.fileNo}
                    </span>
                  )}
                </div>
                <div className="pt-4 px-1.5 pb-1 flex items-baseline justify-between">
                  <div>
                    <h2 className="font-bold text-xl text-[#0b162c] group-hover:text-[#c99a2c] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-xs text-[#5c677d] tracking-wide mt-1">
                      {project.location} • <span className="capitalize">{project.scopeType || 'Residential'}</span>
                      {project.postDates ? ` • ${project.postDates}` : ''}
                    </p>
                  </div>
                  <div className="w-9 h-9 border border-slate-200 rounded-full flex items-center justify-center text-[#0b162c] group-hover:bg-[#0b162c] group-hover:text-[#f1b821] transition-colors shrink-0 ml-3">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full py-16 text-center text-[#5c677d] font-bold text-xl">
              No projects found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f5f6f8] pt-32 text-center text-xs font-mono">Loading projects...</div>}>
      <ProjectsContent />
    </Suspense>
  );
}
