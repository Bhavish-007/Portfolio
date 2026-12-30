import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function AchievementsSection() {
  const { achievements, certifications } = PORTFOLIO_DATA;

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-violet-700 dark:text-violet-400">
            Achievements & Certifications
          </p>
          <h2
            id="achievements-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white"
          >
            Competitive milestones and verified learning
          </h2>
        </div>

        {/* Achievements Bento Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {achievements.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.38,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card card-hover-accent flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-white/[0.08] p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-medium text-blue-700 dark:text-blue-400 font-mono-num">
                    {item.highlight}
                  </p>
                  <Award
                    className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.summary}
                </p>
              </div>

              <p className="mt-6 border-t border-slate-200/80 dark:border-white/8 pt-4 text-xs text-slate-500 dark:text-slate-400">
                {item.organization}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Certifications Bento Card */}
        <motion.div
          id="certifications"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card card-hover-accent mt-10 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] p-7 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                Certifications
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Courses and structured training in game development, Java, and algorithmic problem solving.
              </p>
            </div>
            <BadgeCheck
              className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
              aria-hidden="true"
            />
          </div>

          <ul className="divide-y divide-slate-200/80 dark:divide-white/[0.08]">
            {certifications.map((cert) => (
              <li
                key={cert.id}
                className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div>
                  <p className="font-display text-base font-semibold text-slate-900 dark:text-[#EEF2FF]">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {cert.description}
                  </p>
                </div>
                <span className="text-sm font-medium text-blue-700 dark:text-blue-400 shrink-0">
                  {cert.issuer}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
