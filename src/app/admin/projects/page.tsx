'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/AuthContext';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  X,
  Upload,
  Sparkles,
  CheckCircle2,
  ShieldAlert,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import {
  fetchAdminPortfolioProjects,
  savePortfolioProject,
  deletePortfolioProject,
  uploadProjectCoverImage,
  seedConceptProjectsToFirestore,
  PRESET_PROJECT_IMAGES,
  PortfolioProjectInput,
} from '@/lib/portfolioProjects';
import { ProjectDetail, ALL_PROJECTS_CATALOG } from '@/data/projectsCatalog';

const EMPTY_FORM: PortfolioProjectInput = {
  fileNo: '',
  title: '',
  subtitle: '',
  category: 'interior',
  projectType: 'interior',
  scopeType: 'residential',
  status: 'concept',
  isConceptDesign: true,
  isPublic: true,
  city: 'Godda',
  state: 'Jharkhand',
  location: '',
  area: '1,650 sq.ft.',
  year: '2026',
  duration: '3 Months',
  postDates: '',
  coverImage: '/generated/3d_split_living_room.png',
};

export default function AdminProjectsPage() {
  const { user, profile, loading: authLoading } = useAuth();
  const [firestoreProjects, setFirestoreProjects] = useState<(ProjectDetail & { isPublic: boolean })[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'concept' | 'interior' | 'construction'>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<PortfolioProjectInput>(EMPTY_FORM);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const isAdmin = profile?.role === 'admin';

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const list = await fetchAdminPortfolioProjects();
      setFirestoreProjects(list);
    } catch (err) {
      console.error('Failed to fetch admin projects:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && isAdmin) {
      loadProjects();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [authLoading, isAdmin, loadProjects]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setIsModalOpen(true);
  };

  const openEditModal = (p: ProjectDetail) => {
    setEditingId(p.id);
    setForm({
      id: p.id,
      fileNo: p.fileNo || '',
      title: p.title,
      subtitle: p.subtitle,
      category: p.category,
      projectType: p.projectType || 'interior',
      scopeType: p.scopeType || 'residential',
      status: p.status,
      isConceptDesign: Boolean(p.isConceptDesign) || p.status === 'concept',
      isPublic: true,
      city: p.city,
      state: p.state,
      location: p.location,
      area: p.area,
      year: p.year,
      duration: p.duration,
      postDates: p.postDates || '',
      coverImage: p.coverImage,
    });
    setIsModalOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const url = await uploadProjectCoverImage(file, form.fileNo || 'project');
      setForm((prev) => ({ ...prev, coverImage: url }));
      showToast('Cover image uploaded successfully.');
    } catch (err) {
      console.error('Image upload error:', err);
      showToast('Image upload failed. You can select a studio preset image below.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !form.title.trim()) return;
    setSaving(true);
    try {
      await savePortfolioProject(
        {
          ...form,
          id: editingId || undefined,
          location: form.location.trim() || `${form.city.trim()}, ${form.state.trim()}`,
        },
        user.uid
      );
      setIsModalOpen(false);
      await loadProjects();
      showToast(editingId ? 'Project updated in Firestore.' : 'New project added to Firestore.');
    } catch (err) {
      console.error('Error saving project:', err);
      showToast('Failed to save project. Check Firestore permissions.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}" from Firestore?`)) return;
    try {
      await deletePortfolioProject(id);
      await loadProjects();
      showToast(`Deleted "${title}".`);
    } catch (err) {
      console.error('Delete failed:', err);
      showToast('Failed to delete project.');
    }
  };

  const handleSeedAll30 = async () => {
    if (!user) return;
    setSeeding(true);
    try {
      const count = await seedConceptProjectsToFirestore(user.uid);
      await loadProjects();
      showToast(`Synced ${count} Oct–Dec 2026 Concept Design projects to Firestore.`);
    } catch (err) {
      console.error('Seed error:', err);
      showToast('Sync failed. Ensure your account has admin role in Firestore.');
    } finally {
      setSeeding(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f6f8] pt-24">
        <Loader2 className="w-8 h-8 animate-spin text-[#0b162c]" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#eef2f7] via-[#f5f6f8] to-[#fdf8eb] px-6 pt-24 pb-20">
        <div className="glass-card rounded-3xl max-w-md w-full p-8 text-center space-y-5">
          <div className="w-14 h-14 bg-[#0b162c] text-[#f1b821] rounded-full flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-[#0b162c]">Admin Access Required</h1>
          <p className="text-sm text-[#5c677d]">
            {user
              ? `Signed in as ${user.email}. Only accounts with the Administrator role can add or edit portfolio projects.`
              : 'Please sign in with an Administrator account to manage projects.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            {!user && (
              <Link
                href="/login?redirect=/admin/projects"
                className="glass-shine px-6 py-3 bg-[#0b162c] text-[#f1b821] text-xs uppercase tracking-wider font-bold rounded-full"
              >
                Sign In as Admin
              </Link>
            )}
            <Link
              href="/projects"
              className="px-6 py-3 border border-slate-300 text-[#0b162c] text-xs uppercase tracking-wider font-bold rounded-full hover:bg-white"
            >
              View Public Projects
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Merge Firestore projects with static catalog for full visibility
  const firestoreIds = new Set(firestoreProjects.map((p) => p.id.toLowerCase()));
  const combinedList: (ProjectDetail & { source: 'firestore' | 'catalog' })[] = [
    ...firestoreProjects.map((p) => ({ ...p, source: 'firestore' as const })),
    ...ALL_PROJECTS_CATALOG.filter((p) => !firestoreIds.has(p.id.toLowerCase())).map((p) => ({
      ...p,
      source: 'catalog' as const,
    })),
  ];

  const filtered = combinedList.filter((p) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      (p.fileNo || '').toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (filterMode === 'concept') return Boolean(p.isConceptDesign) || p.status === 'concept';
    if (filterMode === 'interior') return p.projectType === 'interior' || p.category === 'interior';
    if (filterMode === 'construction') return p.projectType === 'construction' || p.category === 'turnkey' || p.category === 'architecture';
    return true;
  });

  return (
    <div className="relative pt-24 pb-20 bg-gradient-to-b from-[#f5f6f8] via-[#eef2f7] to-[#f5f6f8] min-h-screen overflow-hidden">
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#f1b821]/14 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-dark px-6 py-3 rounded-full text-sm text-white flex items-center gap-2 shadow-2xl border border-[#f1b821]/40">
            <CheckCircle2 className="w-4 h-4 text-[#f1b821]" />
            <span>{toast}</span>
          </div>
        )}

        {/* Header */}
        <div className="py-10 border-b border-slate-200/80 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
              Admin Project Manager
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-[#0b162c]">
              Portfolio &amp; Concept Projects
            </h1>
            <p className="text-xs text-[#5c677d] mt-2">
              Firestore Live: {firestoreProjects.length} • Catalog Total: {combinedList.length}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSeedAll30}
              disabled={seeding}
              className="glass-card glass-shine inline-flex items-center space-x-2 px-5 py-3 text-xs uppercase tracking-wider font-bold text-[#0b162c] rounded-full hover:-translate-y-0.5 disabled:opacity-50"
            >
              {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-[#c99a2c]" />}
              <span>{seeding ? 'Syncing 30 Concepts...' : 'Sync 30 PDF Concepts to DB'}</span>
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="glass-shine inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] text-xs uppercase tracking-wider font-bold rounded-full shadow-md hover:scale-105 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="py-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#5c677d] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by File No., project title, or city..."
              className="w-full pl-11 pr-4 py-2.5 glass-card rounded-full text-sm text-[#0b162c] focus:outline-none focus:border-[#0b162c]"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(['all', 'concept', 'interior', 'construction'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setFilterMode(mode)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-bold transition-all ${
                  filterMode === mode
                    ? 'bg-[#0b162c] text-[#f1b821]'
                    : 'glass-card text-[#5c677d] hover:text-[#0b162c]'
                }`}
              >
                {mode === 'all' ? 'All' : mode === 'concept' ? 'Concept Design' : mode}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-[#0b162c]" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
            {filtered.map((proj) => (
              <div key={proj.id} className="glass-card glass-shine rounded-3xl p-4 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-200 mb-4">
                    <Image src={proj.coverImage} alt={proj.title} fill sizes="400px" className="object-cover" />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      {(proj.isConceptDesign || proj.status === 'concept') && (
                        <span className="glass-dark px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold text-[#f1b821]">
                          Concept Design
                        </span>
                      )}
                      <span className="glass-pill px-2.5 py-1 rounded-full text-[10px] uppercase font-bold text-white bg-[#0b162c]/70">
                        {proj.source === 'firestore' ? 'Live DB' : 'Catalog'}
                      </span>
                    </div>
                    {proj.fileNo && (
                      <span className="absolute bottom-3 right-3 glass-dark px-2.5 py-1 rounded-full text-[10px] font-mono font-bold text-white">
                        {proj.fileNo}
                      </span>
                    )}
                  </div>

                  <h2 className="font-bold text-lg text-[#0b162c]">{proj.title}</h2>
                  <p className="text-xs text-[#5c677d] mt-1">
                    {proj.location} • {proj.area} {proj.postDates ? `• ${proj.postDates}` : ''}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <Link
                    href={`/projects/${proj.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b162c] hover:text-[#c99a2c]"
                  >
                    <span>Preview</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(proj)}
                      className="p-2 rounded-full border border-slate-200 text-[#0b162c] hover:bg-[#0b162c] hover:text-[#f1b821] transition-colors"
                      title="Edit / Save to Firestore"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    {proj.source === 'firestore' && (
                      <button
                        type="button"
                        onClick={() => handleDelete(proj.id, proj.title)}
                        className="p-2 rounded-full border border-red-200 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                        title="Delete from Firestore"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0b162c]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#0b162c]"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-2xl font-bold text-[#0b162c] mb-1">
              {editingId ? 'Edit Project' : 'Add New Project'}
            </h2>
            <p className="text-xs text-[#5c677d] mb-6">
              Projects marked public appear immediately on the website&apos;s /projects page.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    File No.
                  </label>
                  <input
                    type="text"
                    value={form.fileNo}
                    onChange={(e) => setForm({ ...form, fileNo: e.target.value })}
                    placeholder="e.g. GI-2026-PR-1056"
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g. Luxury 3BHK Interior"
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.subtitle}
                  onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                  placeholder="Brief visual summary..."
                  className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as PortfolioProjectInput['category'] })}
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  >
                    <option value="interior">Interior</option>
                    <option value="turnkey">Turnkey</option>
                    <option value="architecture">Architecture</option>
                    <option value="renovation">Renovation</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    Type
                  </label>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value as 'interior' | 'construction' })}
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  >
                    <option value="interior">Interior</option>
                    <option value="construction">Construction</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    Scope
                  </label>
                  <select
                    value={form.scopeType}
                    onChange={(e) => setForm({ ...form, scopeType: e.target.value as 'residential' | 'commercial' })}
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    Area
                  </label>
                  <input
                    type="text"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    placeholder="1,650 sq.ft."
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block mb-1">
                    Post Dates
                  </label>
                  <input
                    type="text"
                    value={form.postDates}
                    onChange={(e) => setForm({ ...form, postDates: e.target.value })}
                    placeholder="01–03 Oct 2026"
                    className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  />
                </div>
              </div>

              {/* Cover Image */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#5c677d] block">
                  Cover Image (Upload, URL, or Studio Preset)
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={form.coverImage}
                    onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                    placeholder="/generated/3d_split_living_room.png or https://..."
                    className="flex-1 p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-sm text-[#0b162c]"
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b162c] text-[#f1b821] text-xs font-bold cursor-pointer hover:bg-[#162442]">
                    {uploadingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>

                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) setForm({ ...form, coverImage: e.target.value });
                  }}
                  className="w-full p-2.5 rounded-xl bg-[#f5f6f8] border border-slate-200 text-xs text-[#5c677d]"
                >
                  <option value="">Or pick a Studio Preset Image...</option>
                  {PRESET_PROJECT_IMAGES.map((img) => (
                    <option key={img.url} value={img.url}>
                      {img.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b162c] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isConceptDesign}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        isConceptDesign: e.target.checked,
                        status: e.target.checked ? 'concept' : 'completed',
                      })
                    }
                    className="w-4 h-4 accent-[#0b162c]"
                  />
                  <span>Label as &ldquo;Concept Design&rdquo;</span>
                </label>

                <label className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b162c] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.isPublic}
                    onChange={(e) => setForm({ ...form, isPublic: e.target.checked })}
                    className="w-4 h-4 accent-[#0b162c]"
                  />
                  <span>Publish on /projects</span>
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 rounded-full border border-slate-200 text-xs uppercase tracking-wider font-bold text-[#5c677d] hover:text-[#0b162c]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="glass-shine px-8 py-2.5 rounded-full bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] text-xs uppercase tracking-wider font-bold shadow-md disabled:opacity-50"
                >
                  {saving ? 'Saving...' : editingId ? 'Update Project' : 'Save Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
