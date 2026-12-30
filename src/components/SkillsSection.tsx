import { motion } from 'framer-motion';
import { Box, Gamepad2, Layers, Workflow } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const GAME_DEV_ICONS = [Gamepad2, Workflow, Layers, Box];

export function SkillsSection() {
  const programmingGroup = PORTFOLIO_DATA.skillGroups.find(
    (g) => g.id === 'programming'
  );
  const gameDevGroup = PORTFOLIO_DATA.skillGroups.find(
    (g) => g.id === 'game-dev'
  );
  const interestsGroup = PORTFOLIO_DATA.skillGroups.find(
    (g) => g.id === 'interests'
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-slate-200/80 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
            Skills & Interests
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white"
          >
            Technical foundation and domains I explore
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
            Core programming languages and computer science fundamentals separated cleanly from broader areas of interest.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Programming & Technical Skills */}
          {programmingGroup && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card card-hover-accent rounded-2xl border border-slate-200/90 dark:border-white/[0.08] p-7 sm:p-8 lg:col-span-7"
            >
              <div className="border-b border-slate-200 dark:border-white/10 pb-5">
                <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                  {programmingGroup.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {programmingGroup.subtitle}
                </p>
              </div>

              <div className="mt-2 divide-y divide-slate-200/75 dark:divide-white/8">
                {programmingGroup.items.map((item) => (
                  <div
                    key={item.name}
                    className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <span className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 sm:col-span-5">
                      {item.name}
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-400 sm:col-span-7">
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Areas of Interest */}
          {interestsGroup && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card card-hover-accent flex flex-col rounded-2xl border border-slate-200/90 dark:border-white/[0.08] p-7 sm:p-8 lg:col-span-5"
            >
              <div className="border-b border-slate-200 dark:border-white/10 pb-5">
                <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                  {interestsGroup.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {interestsGroup.subtitle}
                </p>
              </div>

              <div className="mt-2 flex flex-1 flex-col divide-y divide-slate-200/75 dark:divide-white/8">
                {interestsGroup.items.map((item) => (
                  <div key={item.name} className="py-5">
                    <h4 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                      {item.name}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Dedicated Game Development Category */}
          {gameDevGroup && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card card-hover-accent rounded-2xl border border-slate-200/90 dark:border-white/[0.08] p-7 sm:p-8 lg:col-span-12"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                    {gameDevGroup.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {gameDevGroup.subtitle}
                  </p>
                </div>
                <Gamepad2
                  className="h-5 w-5 shrink-0 text-violet-600 dark:text-violet-400"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {gameDevGroup.items.map((item, idx) => {
                  const Icon = GAME_DEV_ICONS[idx % GAME_DEV_ICONS.length];
                  return (
                    <div key={item.name} className="flex flex-col">
                      <Icon
                        className="h-5 w-5 text-blue-600 dark:text-blue-400"
                        aria-hidden="true"
                      />
                      <h4 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-[#EEF2FF]">
                        {item.name}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
