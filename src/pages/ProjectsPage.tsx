import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Layers, CheckCircle2, ArrowRight, Compass, ShieldCheck, ExternalLink } from 'lucide-react';

interface ProjectItem {
  id: string;
  title: string;
  category: 'tower' | 'commercial' | 'refurbishment' | 'civic';
  categoryLabel: string;
  location: string;
  image: string;
  storeys: string;
  area: string;
  breeam: string;
  status: string;
  description: string;
  isFlagship?: boolean;
}

export const ProjectsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const projects: ProjectItem[] = [
    {
      id: 'buildright-tower',
      title: 'The BuildRight Tower',
      category: 'tower',
      categoryLabel: 'Landmark High-Rise',
      location: 'South Bank, London SE1',
      image: '/sequences/seq-04/optimized/frame_045.webp?v=br1',
      storeys: '42 Storeys',
      area: '850,000 sq ft',
      breeam: 'BREEAM Outstanding',
      status: 'Architectural Concept Showcase',
      description: 'The signature architectural masterpiece featured in our cinematic sequence. A 42-storey mixed-use tower with rounded flowing floor plates, champagne bronze vertical louvres, landscaped multi-level podium, and a sculptural open crown over the River Thames.',
      isFlagship: true,
    },
    {
      id: 'river-wharf-substructure',
      title: 'Thames Quay Geotechnical & Piling Works',
      category: 'commercial',
      categoryLabel: 'Ground Engineering',
      location: 'Blackfriars, London EC4',
      image: '/sequences/seq-02/optimized/frame_040.webp?v=br1',
      storeys: 'Sub-Ground 3 Levels',
      area: '22,000 m² footprint',
      breeam: 'ISO 14001 Compliant',
      status: 'Engineering Benchmark',
      description: 'Complex substructure excavation and 1,200mm contiguous bored piling adjacent to river embankments and subterranean railway assets, utilizing computerized laser theodolite grids.',
    },
    {
      id: 'superstructure-climbing-core',
      title: 'City Riverside Core & Concrete Superstructure',
      category: 'tower',
      categoryLabel: 'Superstructure Delivery',
      location: 'Canary Wharf, London E14',
      image: '/sequences/seq-03/optimized/frame_020.webp?v=br1',
      storeys: '35 Storeys',
      area: '540,000 sq ft',
      breeam: 'BREEAM Excellent',
      status: 'Completed Delivery',
      description: 'Rapid 6-day cycle self-climbing slipform central core with post-tensioned thin slab decks, reducing structural self-weight while accommodating expansive column-free corporate floor plates.',
    },
    {
      id: 'podium-commercial-galleria',
      title: 'Embankment Commercial Terraces & Facade',
      category: 'refurbishment',
      categoryLabel: 'Facade & Podium Upgrade',
      location: 'Vauxhall, London SW8',
      image: '/sequences/seq-04/optimized/frame_015.webp?v=br1',
      storeys: '5 Storeys Podium',
      area: '180,000 sq ft',
      breeam: 'EPC A Rated',
      status: 'Delivered Project',
      description: 'Curved acoustic double-glazed curtain wall replacement and integrated bronze architectural ribs, incorporating lush multi-tier garden terraces and high-spec corporate retail suites.',
    },
    {
      id: 'st-katharine-dock-commercial',
      title: 'Docklands Commercial Headquarters Cat A',
      category: 'commercial',
      categoryLabel: 'Commercial Build',
      location: 'Tower Bridge, London E1W',
      image: '/sequences/seq-01/optimized/frame_050.webp?v=br1',
      storeys: '12 Storeys',
      area: '240,000 sq ft',
      breeam: 'BREEAM Very Good',
      status: 'Commercial Handover',
      description: 'Turnkey main contracting encompassing riverbank site hoarding, structural steel framing, thermal envelope, and full Cat A base-build office delivery.',
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-28 pb-20 bg-buildright-navy text-slate-100 min-h-screen">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-buildright-bronze/15 border border-buildright-bronze/30 text-buildright-champagne text-xs font-mono uppercase tracking-wider">
            <Compass size={13} className="text-buildright-bronze" />
            <span>British Architectural & Engineering Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
            Projects Portfolio
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            A showcase of precision commercial contracting across London and the UK. Each project demonstrates our structural rigor, environmental standards, and uncompromising architectural finish.
          </p>
          <div className="pt-1 text-xs font-mono text-slate-400">
            * Note: The BuildRight Tower is presented as our benchmark Concept Showcase demonstrating our flagship engineering capabilities.
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-10">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeFilter === 'all'
                ? 'bg-buildright-bronze text-white shadow-glow-bronze'
                : 'glass-panel text-slate-300 hover:text-white'
            }`}
          >
            All Projects ({projects.length})
          </button>
          <button
            onClick={() => setActiveFilter('tower')}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeFilter === 'tower'
                ? 'bg-buildright-bronze text-white shadow-glow-bronze'
                : 'glass-panel text-slate-300 hover:text-white'
            }`}
          >
            Landmark High-Rise
          </button>
          <button
            onClick={() => setActiveFilter('commercial')}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeFilter === 'commercial'
                ? 'bg-buildright-bronze text-white shadow-glow-bronze'
                : 'glass-panel text-slate-300 hover:text-white'
            }`}
          >
            Commercial Developments
          </button>
          <button
            onClick={() => setActiveFilter('refurbishment')}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              activeFilter === 'refurbishment'
                ? 'bg-buildright-bronze text-white shadow-glow-bronze'
                : 'glass-panel text-slate-300 hover:text-white'
            }`}
          >
            Refurbishment & Facades
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`rounded-3xl glass-card border overflow-hidden flex flex-col justify-between group transition-all duration-300 ${
                project.isFlagship
                  ? 'border-buildright-bronze/50 shadow-glow-bronze lg:col-span-2'
                  : 'border-white/10 hover:border-buildright-bronze/30'
              }`}
            >
              {/* Media Header */}
              <div className={`relative w-full overflow-hidden ${project.isFlagship ? 'h-80 sm:h-96' : 'h-64'}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-buildright-navy via-buildright-navy/30 to-transparent pointer-events-none" />

                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-buildright-midnight/85 backdrop-blur-md border border-buildright-bronze/40 text-[10px] font-mono text-buildright-champagne uppercase">
                    {project.categoryLabel}
                  </span>
                  {project.isFlagship && (
                    <span className="px-3 py-1 rounded-full bg-buildright-gold/20 backdrop-blur-md border border-buildright-gold/50 text-[10px] font-mono text-buildright-gold uppercase">
                      Signature Concept Showcase
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-slate-300">
                  <span>{project.location}</span>
                  <span className="text-buildright-champagne">{project.status}</span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-buildright-champagne transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Technical Specifications */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5 text-center">
                  <div className="p-2.5 rounded-xl bg-buildright-midnight/80 border border-white/5">
                    <div className="text-[10px] text-slate-400 uppercase font-mono">Storeys</div>
                    <div className="text-xs font-bold text-white mt-0.5">{project.storeys}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-buildright-midnight/80 border border-white/5">
                    <div className="text-[10px] text-slate-400 uppercase font-mono">Gross Area</div>
                    <div className="text-xs font-bold text-white mt-0.5">{project.area}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-buildright-midnight/80 border border-white/5">
                    <div className="text-[10px] text-slate-400 uppercase font-mono">Rating</div>
                    <div className="text-xs font-bold text-buildright-lime mt-0.5">{project.breeam}</div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-buildright-champagne hover:text-white transition-colors"
                  >
                    <span>View Architectural Specifications</span>
                    <ExternalLink size={13} />
                  </button>
                  <Link
                    to="/contact"
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-buildright-bronze hover:text-white text-xs font-medium transition-all"
                  >
                    Tender Inquiry
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Dialog for Project Detail View */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-buildright-bronze/40 relative shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
            >
              ✕
            </button>

            <div className="space-y-4">
              <span className="text-xs font-mono text-buildright-champagne uppercase">
                {selectedProject.categoryLabel} • {selectedProject.location}
              </span>
              <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-display font-bold text-white pr-8">
                {selectedProject.title}
              </h2>

              <div className="h-52 sm:h-60 rounded-2xl overflow-hidden border border-white/10 my-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-white/10 text-center">
                <div className="p-3 rounded-xl bg-buildright-midnight">
                  <div className="text-[10px] text-slate-400 font-mono">HEIGHT / EXTENT</div>
                  <div className="text-sm font-bold text-white">{selectedProject.storeys}</div>
                </div>
                <div className="p-3 rounded-xl bg-buildright-midnight">
                  <div className="text-[10px] text-slate-400 font-mono">FLOORSPACE</div>
                  <div className="text-sm font-bold text-white">{selectedProject.area}</div>
                </div>
                <div className="p-3 rounded-xl bg-buildright-midnight">
                  <div className="text-[10px] text-slate-400 font-mono">ENVIRONMENTAL</div>
                  <div className="text-sm font-bold text-buildright-lime">{selectedProject.breeam}</div>
                </div>
              </div>

              <div className="pt-6 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 rounded-xl glass-panel text-xs text-slate-300 hover:text-white"
                >
                  Close
                </button>
                <Link
                  to="/contact"
                  className="px-5 py-2.5 rounded-xl bg-buildright-bronze hover:bg-buildright-bronzeLight text-white text-xs font-semibold"
                >
                  Discuss Similar Scheme
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
