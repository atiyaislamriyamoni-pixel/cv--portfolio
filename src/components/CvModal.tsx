import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  ACADEMIC_TIMELINE,
  LANGUAGES,
  LIFESTYLE_VALUES,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

function buildStandaloneCvHtml(): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${esc(PROFILE.fullName)} — Curriculum Vitae</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #18181b; max-width: 820px; margin: 36px auto; padding: 0 24px; line-height: 1.55; }
  header { border-bottom: 3px solid #ff2e93; padding-bottom: 16px; margin-bottom: 24px; }
  h1 { margin: 0; font-size: 28px; color: #121214; }
  .role { margin: 6px 0 8px; font-weight: 600; color: #b81d66; }
  .meta { font-size: 13px; color: #52525b; }
  h2 { font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #9a6b00; border-bottom: 1px solid #e4e4e7; padding-bottom: 4px; margin: 24px 0 12px; }
  .item { margin-bottom: 14px; }
  .item-title { font-weight: 700; margin: 0; }
  .item-sub { font-size: 13px; color: #52525b; margin: 2px 0 4px; }
  p { margin: 4px 0; font-size: 14px; }
  ul { margin: 6px 0 0; padding-left: 18px; font-size: 14px; }
</style>
</head>
<body>
<header>
  <h1>${esc(PROFILE.fullName)}</h1>
  <div class="role">${esc(PROFILE.headlineRole)}</div>
  <div class="meta">${esc(PROFILE.email)} &middot; ${esc(PROFILE.phone)} &middot; ${esc(PROFILE.location)} &middot; ${esc(PROFILE.facebookUrl)}</div>
</header>
<section>
  <h2>Profile</h2>
  <p>${esc(PROFILE.bio)}</p>
</section>
<section>
  <h2>Education</h2>
  ${ACADEMIC_TIMELINE.map(
    (e) => `<div class="item">
      <p class="item-title">${esc(e.institution)}</p>
      <p class="item-sub">${esc(e.degree)} — ${esc(e.status)}</p>
      <p>${esc(e.details)}</p>
    </div>`,
  ).join('')}
</section>
<section>
  <h2>Experience &amp; Projects</h2>
  ${PROJECTS.map(
    (p) => `<div class="item">
      <p class="item-title">${esc(p.title)}</p>
      <p class="item-sub">${esc(p.tag)} &middot; ${esc(p.contributions.join(', '))}</p>
      <p>${esc(p.description)}</p>
    </div>`,
  ).join('')}
</section>
<section>
  <h2>Skills</h2>
  <ul>
    ${SKILLS.map((s) => `<li><strong>${esc(s.name)}</strong> (${s.level}%) — ${esc(s.subtitle)}</li>`).join('')}
  </ul>
</section>
<section>
  <h2>Languages</h2>
  <p>${LANGUAGES.map((l) => `${esc(l.name)} (${esc(l.proficiency)})`).join(' &middot; ')}</p>
</section>
<section>
  <h2>Interests &amp; Values</h2>
  <p>${LIFESTYLE_VALUES.map((v) => esc(v.label)).join(' &middot; ')}</p>
</section>
</body>
</html>`;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleDownloadHtml = () => {
    const html = buildStandaloneCvHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Atiya-Islam-Riyamoni-CV.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-heading"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="print-only-cv relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#16161B] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
          >
            {/* Modal Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4 sm:px-7">
              <div>
                <h2
                  id="cv-modal-heading"
                  className="font-display text-lg font-bold text-[#F5F3F0]"
                >
                  Curriculum Vitae Preview
                </h2>
                <p className="text-xs text-[#ABA59D]">
                  Print as PDF or download a standalone copy
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 text-xs font-semibold text-[#F5F3F0] cursor-pointer transition-colors hover:border-[#FFD700] hover:text-[#FFD700]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-white cursor-pointer btn-neon-gradient"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#D6D1CB] cursor-pointer transition-colors hover:border-[#FF2E93] hover:text-[#FFD700]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* CV Paper Sheet */}
            <div className="overflow-y-auto bg-white p-6 sm:p-10 text-[#18181B]">
              <header className="border-b-2 border-[#FF2E93] pb-5">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#121214]">
                  {PROFILE.fullName}
                </h1>
                <p className="mt-1 text-sm font-semibold text-[#C2186A]">
                  {PROFILE.headlineRole}
                </p>
                <p className="mt-2 text-xs text-[#52525B]">
                  {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
                </p>
              </header>

              <div className="mt-6 space-y-6 text-sm">
                <div>
                  <h3 className="text-xs font-bold tracking-[0.12em] text-[#A16E00] uppercase">
                    Profile
                  </h3>
                  <p className="mt-2 leading-relaxed text-[#27272A]">
                    {PROFILE.bio}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-[0.12em] text-[#A16E00] uppercase">
                    Education
                  </h3>
                  <div className="mt-2 space-y-3">
                    {ACADEMIC_TIMELINE.map((edu) => (
                      <div key={edu.institution}>
                        <p className="font-bold text-[#121214]">
                          {edu.institution}
                        </p>
                        <p className="text-xs text-[#52525B]">
                          {edu.degree} · {edu.status}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-[0.12em] text-[#A16E00] uppercase">
                    Experience &amp; Projects
                  </h3>
                  <div className="mt-2 space-y-3">
                    {PROJECTS.map((proj) => (
                      <div key={proj.id}>
                        <p className="font-bold text-[#121214]">{proj.title}</p>
                        <p className="text-xs text-[#C2186A]">{proj.tag}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#3F3F46]">
                          {proj.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold tracking-[0.12em] text-[#A16E00] uppercase">
                      Skills
                    </h3>
                    <ul className="mt-2 space-y-1 text-xs text-[#27272A]">
                      {SKILLS.map((s) => (
                        <li key={s.name} className="flex justify-between gap-2">
                          <span>{s.name}</span>
                          <span className="font-mono font-semibold tabular-nums">
                            {s.level}%
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold tracking-[0.12em] text-[#A16E00] uppercase">
                      Languages &amp; Values
                    </h3>
                    <p className="mt-2 text-xs text-[#27272A]">
                      {LANGUAGES.map(
                        (l) => `${l.name} (${l.proficiency})`,
                      ).join(' · ')}
                    </p>
                    <p className="mt-2 text-xs text-[#52525B]">
                      {LIFESTYLE_VALUES.map((v) => v.label).join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
