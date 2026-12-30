import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, Moon, Sun, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  getInitials,
  isResumeDownloadAvailable,
  type ThemeMode,
} from '../utils/portfolioUtils';

interface HeroProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Hero({ theme, onToggleTheme }: HeroProps) {
  const { profile, resume, socialLinks, highlights } = PORTFOLIO_DATA;
  const [photoError, setPhotoError] = useState(false);
  const showPhoto = Boolean(profile.photoUrl.trim()) && !photoError;
  const showResume = isResumeDownloadAvailable(resume);
  const initials = getInitials(profile.fullName);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative border-b border-slate-200/80 dark:border-white/[0.08]"
    >

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
        {/* Compact hero utility row with theme toggle immediately accessible above the fold */}
        <div className="mb-10 flex items-center justify-between gap-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {profile.location}
          </p>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 dark:border-white/12 bg-white/75 dark:bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors hover:border-blue-500/50 hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark mode</span>
              </>
            )}
          </button>
        </div>

        {/* Asymmetric Split Hero */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="mb-4 text-sm font-medium text-blue-700 dark:text-blue-400">
              B.Tech CSE (Data Science) · 2025–2029
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-slate-950 dark:text-white">
              {profile.fullName}
            </h1>

            <p className="mt-5 flex flex-col gap-1 text-sm font-medium text-slate-700 dark:text-slate-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2">
              {profile.roles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span>{role}</span>
                  {index < profile.roles.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden text-slate-400 dark:text-slate-600 sm:inline"
                    >
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {profile.heroLead}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 dark:bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 dark:border-white/15 bg-white/70 dark:bg-white/[0.03] px-6 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors hover:border-blue-600/60 dark:hover:border-blue-400/60 hover:bg-slate-100 dark:hover:bg-white/[0.07] whitespace-nowrap shrink-0"
              >
                Contact Me
              </a>

              {showResume && (
                <a
                  href={resume.url}
                  download
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 px-5 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 transition-colors hover:border-violet-500/60 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{resume.label}</span>
                </a>
              )}
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-200 dark:border-white/10 pt-6">
              {socialLinks.map((link) => {
                const Icon =
                  link.kind === 'github'
                    ? Github
                    : link.kind === 'linkedin'
                    ? Linkedin
                    : Mail;
                const isExternal = link.kind !== 'email';
                return (
                  <a
                    key={link.kind}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:text-blue-700 dark:hover:text-blue-400 whitespace-nowrap shrink-0"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right column: Replaceable Profile Photo Frame with subtle blue glow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full">
              {/* Restrained electric blue halo behind the profile frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[28px] bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.22),rgba(139,92,246,0.12)_48%,transparent_72%)] blur-xl"
              />
              <div className="glass-card card-hover-accent relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-blue-500/20 dark:border-blue-400/25 p-6 sm:p-8 lg:min-h-[420px]">
                {showPhoto ? (
                  <img
                    src={profile.photoUrl}
                    alt={profile.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <>
                    {/* Subtle blueprint grid inside the replaceable portrait frame */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_22%,rgba(59,130,246,0.2),transparent_55%),radial-gradient(circle_at_24%_82%,rgba(139,92,246,0.16),transparent_55%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.06] dark:opacity-[0.08]"
                      style={{
                        backgroundImage:
                          'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                        backgroundSize: '36px 36px',
                      }}
                    />

                    <div className="relative flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>Portrait slot</span>
                      <User className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                    </div>

                    <div className="relative my-8 flex flex-col items-center justify-center text-center">
                      <div className="flex h-28 w-28 items-center justify-center rounded-full border border-blue-500/35 dark:border-blue-400/40 bg-white/80 dark:bg-[#0B1222]/85 shadow-[0_0_40px_-8px_rgba(59,130,246,0.45)] backdrop-blur-md">
                        <span className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-[#EEF2FF]">
                          {initials}
                        </span>
                      </div>
                      <p className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-[#EEF2FF]">
                        {profile.shortBrand}
                      </p>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        Replace with your profile photo
                      </p>
                    </div>

                    <div className="relative flex items-center justify-between border-t border-slate-200/80 dark:border-white/10 pt-4 text-xs text-slate-500 dark:text-slate-400">
                      <span>CMR Institute of Technology</span>
                      <span className="font-mono-num">2025–2029</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width factual highlights strip below the hero split */}
        <div className="glass-card mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-slate-200/75 dark:bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="bg-white/95 dark:bg-[#0B101D]/90 px-5 py-4"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-[#EEF2FF] font-mono-num">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
