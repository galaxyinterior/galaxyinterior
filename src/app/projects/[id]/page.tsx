import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Calendar, Layers } from "lucide-react";
import type { Metadata } from "next";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import { PROJECTS_CATALOG, getProjectByIdOrSlug, ProjectDetail } from "@/data/projectsCatalog";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await fetchProject(id);

  if (!project) {
    return {
      title: "Project | Galaxy Interior",
      description: "Architecture and interior design by Galaxy Interior."
    };
  }

  return {
    title: `${project.title} | Galaxy Interior`,
    description: `${project.subtitle} Located in ${project.location}.`,
  };
}

async function fetchProject(id: string): Promise<ProjectDetail | undefined> {
  const localProject = getProjectByIdOrSlug(id);
  if (localProject) {
    return localProject;
  }

  try {
    const docRef = doc(db, "projects", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const data = docSnap.data() as any;
      return {
        id: docSnap.id,
        slug: docSnap.id,
        title: data.projectName || data.title || "Custom Residence",
        subtitle: data.subtitle || data.description || "Architectural project executed by Galaxy Interior.",
        category: data.category || "turnkey",
        categoryLabel: data.categoryLabel || "Turnkey Build",
        status: data.status?.toLowerCase() || "completed",
        location: data.location || "Eastern Region, India",
        city: data.city || data.location?.split(",")[0]?.trim() || "Regional Hub",
        state: data.state || "Jharkhand / Bihar",
        area: data.areaSqft ? `${data.areaSqft} sq.ft.` : data.area || "4,000 sq.ft.",
        plotSize: data.plotSize || "Custom Residential Plot",
        year: data.year || "2024",
        duration: data.duration || "10 Months",
        scope: data.scope || "Full-Service Turnkey Civil Construction",
        coverImage: data.coverImage || "/services/service_interior_1787300041689.jpg",
        galleryImages: data.galleryImages || [data.coverImage || "/services/service_interior_1787300041689.jpg"],
        clientBrief: data.clientBrief || "Bespoke architectural residence tailored to family requirements.",
        architecturalApproach: data.architecturalApproach || "Engineered with focus on natural ventilation and spatial harmony.",
        team: {
          leadArchitect: data.leadArchitect || "Galaxy Design Studio",
          structuralEngineer: data.structuralEngineer || "Galaxy Civil Engineering",
          siteEngineer: data.siteEngineer || "Resident Engineer Team",
          stylingDirector: data.stylingDirector || "Interior Styling Lead",
        },
        keySpecs: [
          { label: "Structural Frame", spec: "Fe-550D TMT & RCC" },
          { label: "Interior Joinery", spec: "BWP 710 Marine Ply" },
        ],
        highlights: data.highlights || ["Custom Layout", "Vastu Aligned"],
        deliverables: data.deliverables || ["Architectural Blueprints", "Civil Construction", "Turnkey Handover"]
      };
    }
  } catch (err) {
    console.error("Error fetching project:", err);
  }

  return undefined;
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = await fetchProject(id);

  if (!project) {
    notFound();
  }

  const gallery = project.galleryImages && project.galleryImages.length > 0 
    ? project.galleryImages 
    : [project.coverImage];

  const similarProjects = PROJECTS_CATALOG.filter(p => p.id !== project.id).slice(0, 3);

  return (
    <div className="bg-[#f5f6f8] min-h-screen">
      {/* Full-width cover photograph */}
      <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden bg-[#0b162c]">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b162c]/90 via-[#0b162c]/40 to-transparent" />
        <div className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-14">
          <Link
            href="/projects"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-white/70 hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Projects</span>
          </Link>
          <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold mb-2 block">
            {project.isConceptDesign ? `Concept Design${project.fileNo ? ` • ${project.fileNo}` : ''}` : project.categoryLabel}
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold text-white">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Project Meta Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#5c677d] block font-semibold">Location</span>
            <span className="font-medium text-[#0b162c] mt-1 block">{project.location}</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-[#5c677d] block font-semibold">Area</span>
            <span className="font-medium text-[#0b162c] mt-1 block">{project.area}</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-[#5c677d] block font-semibold">Timeline</span>
            <span className="font-medium text-[#0b162c] mt-1 block">{project.duration}</span>
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-[#5c677d] block font-semibold">Year</span>
            <span className="font-medium text-[#0b162c] mt-1 block">{project.year}</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16 space-y-20">
        {/* Photo Gallery Grid */}
        <section>
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-[#f1b821] font-bold block mb-2">
              Photography
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Gallery
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gallery.map((img, idx) => (
              <div key={idx} className="glass-card glass-shine p-2.5 rounded-3xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200 rounded-2xl">
                  <Image
                    src={img}
                    alt={`${project.title} photo ${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Similar Projects */}
        <section>
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-[#c99a2c] font-bold block mb-2">
              More Architecture
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-[#0b162c]">
              Similar projects
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similarProjects.map((sim) => (
              <Link key={sim.id} href={`/projects/${sim.id}`} className="glass-card glass-shine group block p-3 rounded-3xl hover:-translate-y-1">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100 rounded-2xl">
                  <Image
                    src={sim.coverImage}
                    alt={sim.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="pt-4 px-1.5 pb-1">
                  <h3 className="font-bold text-xl text-[#0b162c] group-hover:text-[#c99a2c] transition-colors">
                    {sim.title}
                  </h3>
                  <p className="text-xs text-[#5c677d] mt-1">{sim.location}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Action Bar */}
        <section className="glass-dark glass-shine p-10 rounded-3xl text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-bold text-2xl md:text-3xl text-white">Interested in a similar design?</h2>
            <p className="text-xs text-white/75 mt-1">Consult with our studio for your residence</p>
          </div>
          <Link
            href="/#inquire"
            className="glass-shine px-8 py-3.5 bg-gradient-to-r from-[#f1b821] via-[#fcd34d] to-[#f1b821] text-[#0b162c] text-xs uppercase tracking-wider font-bold rounded-full hover:scale-105 transition-all shadow-md"
          >
            Get Similar Design
          </Link>
        </section>
      </div>
    </div>
  );
}
