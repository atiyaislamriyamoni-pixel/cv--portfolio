import { motion } from 'framer-motion';
import {
  BookOpen,
  ChefHat,
  GraduationCap,
  Handshake,
  Heart,
  School,
  Sprout,
} from 'lucide-react';
import {
  ACADEMIC_TIMELINE,
  LIFESTYLE_VALUES,
  PROFILE,
} from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

const VALUE_ICONS = {
  gardening: Sprout,
  cooking: ChefHat,
  reading: BookOpen,
  teaching: School,
  outreach: Handshake,
  values: Heart,
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: The Person & Passion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#FF5CA8] uppercase">
              About &amp; Curriculum Vitae
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-[#F5F3F0] text-balance">
              The Person &amp; Passion
            </h2>

            <p className="mt-6 text-[15px] sm:text-base leading-[1.78] text-[#C5C0B9]">
              {PROFILE.bio}
            </p>

            {/* Lifestyle & Values */}
            <div className="mt-10">
              <h3 className="text-sm font-semibold tracking-wide text-[#FFD700]">
                Lifestyle &amp; Values
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {LIFESTYLE_VALUES.map((item) => {
                  const Icon = VALUE_ICONS[item.id];
                  return (
                    <div
                      key={item.id}
                      className="glass-panel flex items-center gap-3 rounded-xl px-4 py-3 transition-colors duration-200 hover:border-[#FF2E93]/40"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF2E93]/18 to-[#FFD700]/16 text-[#FFD700]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-[#EFECE7]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Academic Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[#FFD700]" aria-hidden="true" />
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3F0]">
                Academic Timeline
              </h3>
            </div>

            <div className="relative mt-8 pl-8">
              {/* Vertical Timeline Rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-3 left-[11px] top-3 w-[2px] bg-gradient-to-b from-[#FF2E93] via-[#FFD700]/75 to-[#FF2E93]/25"
              />

              <div className="flex flex-col gap-6">
                {ACADEMIC_TIMELINE.map((edu, index) => {
                  const isPink = edu.accent === 'pink';
                  return (
                    <motion.article
                      key={edu.institution}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
                      className="glass-panel relative rounded-2xl p-6 transition-all duration-200 hover:border-[#FFD700]/35"
                    >
                      {/* Glowing Marker Node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[29px] top-7 h-4 w-4 rounded-full border-2 border-[#121214] ${
                          isPink
                            ? 'bg-[#FF2E93] shadow-[0_0_16px_rgba(255,46,147,0.85)]'
                            : 'bg-[#FFD700] shadow-[0_0_16px_rgba(255,215,0,0.8)]'
                        }`}
                      />

                      <p
                        className={`font-mono text-xs font-medium tracking-wide ${
                          isPink ? 'text-[#FF6BB3]' : 'text-[#FFD700]'
                        }`}
                      >
                        {edu.status}
                      </p>
                      <h4 className="mt-1.5 font-display text-lg font-bold text-[#F5F3F0]">
                        {edu.institution}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#E5E0D9]">
                        {edu.degree}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#ACA69E]">
                        {edu.details}
                      </p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
