import { db, storage } from '@/lib/firebase';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import {
  ALL_PROJECTS_CATALOG,
  CONCEPT_DESIGN_PROJECTS,
  ProjectDetail,
} from '@/data/projectsCatalog';

export interface PortfolioProjectInput {
  id?: string;
  fileNo?: string;
  title: string;
  subtitle: string;
  category: 'turnkey' | 'interior' | 'architecture' | 'renovation';
  projectType: 'interior' | 'construction';
  scopeType: 'residential' | 'commercial';
  status: 'completed' | 'ongoing' | 'upcoming' | 'concept';
  isConceptDesign: boolean;
  isPublic: boolean;
  city: string;
  state: string;
  location: string;
  area: string;
  year: string;
  duration: string;
  postDates?: string;
  coverImage: string;
  galleryImages?: string[];
  scope?: string;
  highlights?: string[];
  deliverables?: string[];
}

export const PRESET_PROJECT_IMAGES = [
  { label: 'Luxury Living Salon', url: '/generated/3d_split_living_room.png' },
  { label: 'Modern Villa Exterior', url: '/generated/3d_split_villa_exterior.png' },
  { label: 'Modular Kitchen', url: '/generated/3d_split_kitchen.png' },
  { label: 'Master Bedroom Suite', url: '/generated/3d_split_bedroom.png' },
  { label: 'Modern Elevation 3D', url: '/generated/3d_elevation_hero.png' },
  { label: 'Commercial Office / Boardroom', url: '/generated/fur_conference_1776429640881.png' },
  { label: 'Executive Study / Desk', url: '/generated/fur_desk_1776429583007.png' },
  { label: 'Luxury Dining / Hospitality', url: '/generated/fur_dining_1776429623340.png' },
  { label: 'Legacy Villa', url: '/generated/legacy_villa.png' },
  { label: 'Renovation Interior', url: '/services/service_renovation_1787300085173.jpg' },
  { label: 'Turnkey Interior', url: '/services/service_turnkey_1787300070398.jpg' },
  { label: 'Civil Construction', url: '/services/service_construction_1787300029220.jpg' },
];

function mapDocToProjectDetail(docId: string, data: Record<string, unknown>): ProjectDetail {
  const title = (data.title as string) || (data.projectName as string) || 'Untitled Project';
  const fileNo = (data.fileNo as string) || undefined;
  const isConcept = Boolean(data.isConceptDesign) || data.status === 'concept';
  const city = (data.city as string) || 'Ranchi';
  const state = (data.state as string) || 'Jharkhand';
  const location = (data.location as string) || `${city}, ${state}`;
  const coverImage = (data.coverImage as string) || '/generated/3d_interior_hero.png';
  const slug =
    (data.slug as string) ||
    `${(fileNo || docId).toLowerCase()}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;

  return {
    id: docId,
    slug,
    fileNo,
    postDates: (data.postDates as string) || undefined,
    isConceptDesign: isConcept,
    title,
    subtitle: (data.subtitle as string) || (data.description as string) || 'Architectural & interior design showcase.',
    category: (data.category as ProjectDetail['category']) || 'interior',
    projectType: (data.projectType as ProjectDetail['projectType']) || 'interior',
    scopeType: (data.scopeType as ProjectDetail['scopeType']) || 'residential',
    categoryLabel: isConcept
      ? 'Concept Design'
      : ((data.categoryLabel as string) || (data.projectType === 'construction' ? 'Civil & Architecture' : 'Interior Design')),
    status: (data.status as ProjectDetail['status']) || (isConcept ? 'concept' : 'ongoing'),
    location,
    city,
    state,
    area: (data.area as string) || '1,500 sq.ft.',
    plotSize: (data.plotSize as string) || 'Custom',
    year: (data.year as string) || '2026',
    duration: (data.duration as string) || (data.postDates as string) || '3 Months',
    scope: (data.scope as string) || 'Architecture • Interior Design • 3D Visualization',
    coverImage,
    galleryImages: Array.isArray(data.galleryImages) && data.galleryImages.length > 0
      ? (data.galleryImages as string[])
      : [coverImage],
    clientBrief: (data.clientBrief as string) || (data.subtitle as string) || 'Custom architectural and interior execution.',
    architecturalApproach: (data.architecturalApproach as string) || 'Designed for spatial balance, natural daylighting, and material longevity.',
    team: {
      leadArchitect: 'Shivashish Ranjan (Principal)',
      structuralEngineer: 'Er. Alok Verma, M.Tech',
      siteEngineer: 'Galaxy Studio Team',
      stylingDirector: 'Kumkum Ranjan',
    },
    keySpecs: [
      ...(fileNo ? [{ label: 'File Reference', spec: fileNo }] : []),
      { label: 'Classification', spec: isConcept ? 'Concept Design' : 'Executed Portfolio' },
      { label: 'Location', spec: location },
    ],
    highlights: Array.isArray(data.highlights) && data.highlights.length > 0
      ? (data.highlights as string[])
      : ['Bespoke spatial layout & 3D visualization', 'Certified Tier-1 material specifications'],
    deliverables: Array.isArray(data.deliverables) && data.deliverables.length > 0
      ? (data.deliverables as string[])
      : ['2D Architectural Layouts', '3D Photorealistic Renders', 'Itemised BOQ'],
  };
}

export async function fetchPublicPortfolioProjects(): Promise<ProjectDetail[]> {
  try {
    const q = query(collection(db, 'projects'), where('isPublic', '==', true));
    const snap = await getDocs(q);
    const firestoreProjects = snap.docs.map((d) => mapDocToProjectDetail(d.id, d.data()));
    const byId = new Map<string, ProjectDetail>();

    // Firestore entries take precedence over static catalog entries with same id
    for (const p of firestoreProjects) {
      byId.set(p.id.toLowerCase(), p);
    }
    for (const p of ALL_PROJECTS_CATALOG) {
      if (!byId.has(p.id.toLowerCase())) {
        byId.set(p.id.toLowerCase(), p);
      }
    }
    return Array.from(byId.values());
  } catch (err) {
    console.warn('Falling back to static projects catalog:', err);
    return ALL_PROJECTS_CATALOG;
  }
}

export async function fetchPublicProjectByIdOrSlug(idOrSlug: string): Promise<ProjectDetail | undefined> {
  try {
    const directRef = doc(db, 'projects', idOrSlug);
    const directSnap = await getDoc(directRef);
    if (directSnap.exists() && directSnap.data().isPublic === true) {
      return mapDocToProjectDetail(directSnap.id, directSnap.data());
    }

    const q = query(collection(db, 'projects'), where('isPublic', '==', true), where('slug', '==', idOrSlug));
    const snap = await getDocs(q);
    if (!snap.empty) {
      const first = snap.docs[0];
      return mapDocToProjectDetail(first.id, first.data());
    }
  } catch {
    // Fallback to static catalog
  }
  return ALL_PROJECTS_CATALOG.find(
    (p) => p.id === idOrSlug || p.slug === idOrSlug || p.id.toLowerCase() === idOrSlug.toLowerCase()
  );
}

export async function fetchAdminPortfolioProjects(): Promise<(ProjectDetail & { isPublic: boolean; updatedAtMs: number })[]> {
  const q = query(collection(db, 'projects'), where('isPublic', '==', true));
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => {
      const data = d.data();
      const mapped = mapDocToProjectDetail(d.id, data);
      const updated = data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : 0;
      return {
        ...mapped,
        isPublic: Boolean(data.isPublic),
        updatedAtMs: updated,
      };
    })
    .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
}

export async function uploadProjectCoverImage(file: File, fileKey: string): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storageRef = ref(storage, `portfolio_projects/${fileKey}-${Date.now()}-${safeName}`);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

export async function savePortfolioProject(input: PortfolioProjectInput, adminUid: string): Promise<string> {
  const docId =
    input.id?.trim() ||
    (input.fileNo ? input.fileNo.trim().toLowerCase() : `proj-${Date.now()}`);
  const slug = `${docId}-${input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;
  const docRef = doc(db, 'projects', docId);
  const existing = await getDoc(docRef);

  await setDoc(
    docRef,
    {
      projectId: docId,
      slug,
      customerId: adminUid,
      fileNo: input.fileNo || null,
      title: input.title.trim(),
      projectName: input.title.trim(),
      subtitle: input.subtitle.trim(),
      category: input.category,
      projectType: input.projectType,
      scopeType: input.scopeType,
      categoryLabel: input.isConceptDesign
        ? 'Concept Design'
        : input.projectType === 'construction'
        ? 'Civil & Architecture'
        : 'Interior Design',
      status: input.isConceptDesign ? 'concept' : input.status,
      isConceptDesign: input.isConceptDesign,
      isPublic: input.isPublic,
      city: input.city.trim(),
      state: input.state.trim(),
      location: input.location.trim() || `${input.city.trim()}, ${input.state.trim()}`,
      area: input.area.trim() || '1,500 sq.ft.',
      year: input.year.trim() || '2026',
      duration: input.duration.trim() || input.postDates || '3 Months',
      postDates: input.postDates?.trim() || null,
      coverImage: input.coverImage.trim() || '/generated/3d_interior_hero.png',
      galleryImages: input.galleryImages?.length ? input.galleryImages : [input.coverImage.trim() || '/generated/3d_interior_hero.png'],
      scope: input.scope?.trim() || 'Architecture • Interior Design • 3D Visualization',
      highlights: input.highlights?.length ? input.highlights : [],
      deliverables: input.deliverables?.length ? input.deliverables : [],
      updatedAt: serverTimestamp(),
      ...(existing.exists() ? {} : { createdAt: serverTimestamp() }),
    },
    { merge: true }
  );

  return docId;
}

export async function deletePortfolioProject(projectId: string): Promise<void> {
  await deleteDoc(doc(db, 'projects', projectId));
}

export async function seedConceptProjectsToFirestore(adminUid: string): Promise<number> {
  let count = 0;
  for (const proj of CONCEPT_DESIGN_PROJECTS) {
    await savePortfolioProject(
      {
        id: proj.id,
        fileNo: proj.fileNo,
        title: proj.title,
        subtitle: proj.subtitle,
        category: proj.category,
        projectType: proj.projectType || 'interior',
        scopeType: proj.scopeType || 'residential',
        status: 'concept',
        isConceptDesign: true,
        isPublic: true,
        city: proj.city,
        state: proj.state,
        location: proj.location,
        area: proj.area,
        year: proj.year,
        duration: proj.duration,
        postDates: proj.postDates,
        coverImage: proj.coverImage,
        galleryImages: proj.galleryImages,
        scope: proj.scope,
        highlights: proj.highlights,
        deliverables: proj.deliverables,
      },
      adminUid
    );
    count += 1;
  }
  return count;
}
