import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { LANGUAGES, SKILLS } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#FF5CA8] uppercase">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.65rem)] font-bold leading-tight tracking-tight text-[#F5F3F0]">
              Skills &amp; Languages
            </h2>

            <div className="mt-8 space-y-6">
              {SKILLS.map((skill, idx) => (
                <div
                  key={skill.name}
                  className="glass-panel rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-[#F5F3F0]">
                        {skill.name}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-[13px] text-[#ABA59D]">
                        {skill.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-sm sm:text-base font-semibold text-[#FFD700] tabular-nums shrink-0">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Track using compositor-only scaleX */}
                  <div
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency`}
                    className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.9,
                        delay: idx * 0.08,
                        ease: EASE,
                      }}
                      className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#FF1493] via-[#FF2E93] to-[#FFD700] shadow-[0_0_16px_rgba(255,46,147,0.5)]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Languages Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="lg:col-span-5 lg:pt-[86px]"
          >
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF2E93]/22 to-[#FFD700]/18 text-[#FFD700]">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5F3F0]">
                    Languages
                  </h3>
                  <p className="text-xs text-[#ABA59D]">
                    Multilingual communication across study &amp; service
                  </p>
                </div>
              </div>

              {/* Pill badges explicitly requested by user for Languages */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-2 rounded-full border border-[#FF2E93]/35 bg-[#FF2E93]/[0.08] px-4 py-2 text-xs sm:text-[13px] font-medium text-[#F5F3F0]"
                  >
                    <span className="font-semibold text-[#FFD700]">
                      {lang.name}
                    </span>
                    <span aria-hidden="true" className="text-white/30">
                      ·
                    </span>
                    <span>{lang.proficiency}</span>
                  </span>
                ))}
              </div>

              <div className="mt-7 space-y-4 border-t border-white/[0.08] pt-6">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#F5F3F0]">
                        {lang.name}
                      </span>
                      <span className="text-xs font-medium text-[#FF6BB3]">
                        {lang.proficiency}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#ABA59D]">
                      {lang.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
