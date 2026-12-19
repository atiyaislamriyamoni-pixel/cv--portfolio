import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Code2, GraduationCap, Mail, Sprout, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Subtle Ambient Background Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-32 h-[420px] w-[420px] rounded-full bg-[#FF2E93]/16 blur-[120px] animate-ambient-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[440px] w-[440px] rounded-full bg-[#E6A100]/12 blur-[130px] animate-ambient-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_44%,rgba(255,46,147,0.08),transparent_46%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <p className="font-mono text-xs sm:text-sm font-medium tracking-[0.18em] text-[#FFD700] uppercase">
            {PROFILE.heroKicker}
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.06] tracking-tight text-balance">
            <span className="text-gradient-pink-gold text-glow-pink">
              Atiya Islam Riyamoni
            </span>
          </h1>

          <p className="mt-5 max-w-xl font-display text-lg sm:text-xl font-medium leading-snug text-[#F5F3F0]">
            {PROFILE.headlineRole}
          </p>

          <p className="mt-4 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#B8B3AC]">
            {PROFILE.heroSubtext}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 btn-neon-gradient"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#FF2E93]/60 bg-[#FF2E93]/[0.06] px-7 py-3 text-sm font-semibold text-[#F5F3F0] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#FFD700] hover:bg-[#FF2E93]/14 hover:text-[#FFD700]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#FF5CA8]" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Unboxed Credential Line */}
          <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-5 text-xs sm:text-[13px] text-[#B8B3AC]">
            {PROFILE.credentials.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#FFD700]/70">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Portrait & Floating Glass Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
          className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:col-span-5 lg:max-w-none"
        >
          {/* Neon Pink & Gold Backlight Aura */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#FF2E93]/35 via-[#FF1493]/15 to-[#FFD700]/35 blur-2xl opacity-75"
          />

          {/* Main Portrait Frame */}
          <div className="relative rounded-[28px] p-[1.5px] bg-gradient-to-br from-[#FF2E93]/70 via-white/15 to-[#FFD700]/70 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[26.5px] bg-[#18181D]">
              {!imgError ? (
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231924] via-[#17171C] to-[#262016] p-8 text-center">
                  <User className="h-14 w-14 text-[#FFD700]/70" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-[#F5F3F0]">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-xs text-[#B0ABA5]">Dhaka, Bangladesh</p>
                </div>
              )}

              {/* Subtle Bottom Vignette Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121214]/75 via-[#121214]/20 to-transparent"
              />
            </div>
          </div>

          {/* Floating Glassmorphic Badges */}
          <div className="pointer-events-none absolute -left-2 sm:-left-6 top-8 sm:top-10 animate-float-slow">
            <div className="glass-panel-glow flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.55)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF2E93]/25 to-[#FFD700]/20 text-[#FFD700]">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-[13px] font-semibold text-[#F5F3F0] whitespace-nowrap">
                C Language
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-2 sm:-right-5 top-[48%] animate-float-delayed">
            <div className="glass-panel-glow flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.55)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#E6A100]/25 to-[#FF2E93]/20 text-[#FF77B7]">
                <Sprout className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-[13px] font-semibold text-[#F5F3F0] whitespace-nowrap">
                Community Impact
              </span>
            </div>
          </div>

          <div className="pointer-events-none absolute left-4 sm:left-8 -bottom-4 animate-float-slow">
            <div className="glass-panel-glow flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.55)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF2E93]/25 to-[#FFD700]/25 text-[#FFD700]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-[13px] font-semibold text-[#F5F3F0] whitespace-nowrap">
                Educator
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
