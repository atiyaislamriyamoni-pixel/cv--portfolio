import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  HeartHandshake,
  School,
  Terminal,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

const FILTER_OPTIONS: ProjectCategory[] = [
  'All',
  'Teaching',
  'Social Impact',
  'Engineering',
  'Software',
];

const CATEGORY_ICONS = {
  Teaching: School,
  'Social Impact': HeartHandshake,
  Engineering: Cpu,
  Software: Terminal,
} as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#FFD700] uppercase">
              Selected Work &amp; Leadership
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-[#F5F3F0] text-balance">
              Experience &amp; Projects
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter experience and projects"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-[#18181D]/90 p-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedCategory === option;
              return (
                <button
                  key={option}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedCategory(option)}
                  className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF2E93] to-[#E6A100] text-white shadow-[0_4px_16px_rgba(255,46,147,0.35)]'
                      : 'text-[#B0ABA5] hover:bg-white/[0.05] hover:text-[#F5F3F0]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const Icon = CATEGORY_ICONS[project.category];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE }}
                  onClick={() => setActiveProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  className="group glass-panel flex h-full flex-col rounded-2xl p-6 sm:p-7 text-left cursor-pointer transition-all duration-250 hover:-translate-y-1 hover:border-[#FF2E93]/45 hover:shadow-[0_20px_48px_-20px_rgba(255,46,147,0.32)]"
                >
                  {/* Top Row: Quiet Category Kicker & Icon */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-[#FFD700] font-medium">
                      <span className="font-mono text-[#FF6BB3] tabular-nums">
                        {project.index}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                      <span>{project.tag}</span>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF2E93]/18 to-[#FFD700]/15 text-[#FFD700] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-5 font-display text-xl sm:text-[22px] font-bold leading-snug text-[#F5F3F0] transition-colors group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#B8B3AC] flex-1">
                    {project.description}
                  </p>

                  {/* Key Contributions (Clean Unboxed Typographic Metadata) */}
                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <p className="text-[11px] font-medium tracking-[0.12em] text-[#9A948D] uppercase">
                      Key Contributions
                    </p>
                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#E3DDD5]">
                      {project.contributions.join(' · ')}
                    </p>
                  </div>

                  {/* Action Affordance */}
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#FF6BB3] transition-colors group-hover:text-[#FFD700]">
                    <span>View details</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm no-print"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-glow relative w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#D6D1CB] cursor-pointer transition-colors hover:border-[#FF2E93]/60 hover:text-[#FFD700]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <p className="font-mono text-xs font-medium tracking-wider text-[#FFD700]">
                {activeProject.index} · {activeProject.tag}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-display text-2xl font-bold leading-snug text-[#F5F3F0]"
              >
                {activeProject.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#C5C0B9]">
                {activeProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.12em] text-[#FF6BB3] uppercase">
                  Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#E3DDD5]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#FF2E93] to-[#FFD700]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#FFD700] uppercase">
                  Outcome
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#C5C0B9]">
                  {activeProject.outcome}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                <p className="text-xs text-[#A8A29A]">
                  {activeProject.contributions.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="min-h-[40px] rounded-full border border-white/15 px-5 text-xs font-semibold text-[#F5F3F0] cursor-pointer transition-colors hover:border-[#FFD700] hover:text-[#FFD700]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
