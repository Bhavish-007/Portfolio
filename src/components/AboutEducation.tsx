import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function AboutEducation() {
  const { profile, education } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* About Me Bento Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card card-hover-accent rounded-2xl border border-slate-200/90 dark:border-white/[0.08] p-7 sm:p-9 lg:col-span-7"
        >
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white"
          >
            Engineering with curiosity and structure
          </h2>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {profile.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-x-8 gap-y-5 border-t border-slate-200 dark:border-white/10 pt-7 sm:grid-cols-2">
            {profile.focusPillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education Bento Card */}
        <motion.div
          id="education"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card card-hover-accent relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/[0.08] p-7 sm:p-9 lg:col-span-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-violet-600/8 dark:bg-violet-500/12 blur-[64px]"
          />

          <div className="relative">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-violet-700 dark:text-violet-400">
                Education
              </p>
              <GraduationCap
                className="h-5 w-5 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />
            </div>

            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
              {education.institution}
            </h3>

            <p className="mt-2 text-base font-medium text-slate-700 dark:text-slate-300">
              {education.degree}
            </p>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-mono-num">
              {education.period} · {education.location}
            </p>
          </div>

          <div className="relative mt-8 border-t border-slate-200 dark:border-white/10 pt-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Core focus areas
            </p>
            <ul className="mt-3 divide-y divide-slate-200/70 dark:divide-white/8 text-sm text-slate-700 dark:text-slate-300">
              {education.courseworkFocus.map((topic) => (
                <li key={topic} className="py-2">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
