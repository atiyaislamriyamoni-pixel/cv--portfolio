import { Mail, Phone, Share2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0F0F12] py-10 no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm text-[#D6D1CB]">
            Copyright &copy; 2026 {PROFILE.fullName}. All rights reserved.
          </p>
          <p className="mt-1 text-xs text-[#9A948D]">
            Built with neon pink and charcoal gold aesthetics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Atiya Islam Riyamoni"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D6D1CB] transition-colors hover:border-[#FF2E93]/60 hover:text-[#FFD700]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={`tel:${PROFILE.phone}`}
            aria-label="Call Atiya Islam Riyamoni"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D6D1CB] transition-colors hover:border-[#FF2E93]/60 hover:text-[#FFD700]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D6D1CB] transition-colors hover:border-[#FF2E93]/60 hover:text-[#FFD700]"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
