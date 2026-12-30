import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import type { ThemeMode } from '../utils/portfolioUtils';

interface ContactFooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function ContactFooter({ theme, onToggleTheme }: ContactFooterProps) {
  const { profile, socialLinks } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let copiedOk = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
        copiedOk = true;
      }
    } catch {
      copiedOk = false;
    }

    if (!copiedOk) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = profile.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        copiedOk = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copiedOk = false;
      }
    }

    if (copiedOk) {
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-slate-200/80 dark:border-white/10"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card card-hover-accent relative overflow-hidden rounded-2xl border border-slate-200/90 dark:border-white/[0.08] p-8 sm:p-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-[-5%] h-72 w-72 rounded-full bg-blue-600/10 dark:bg-blue-500/14 blur-[90px]"
            />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                  Contact
                </p>
                <h2
                  id="contact-heading"
                  className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
                >
                  Open to conversations, internships, and collaborations
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">
                  Reach out directly via email or connect on GitHub and LinkedIn regarding software development, AI and data science projects, or hackathons.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-700 dark:bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send an email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-900 dark:text-slate-100 transition-colors hover:border-blue-500/60 whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                        <span>Email copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ul className="divide-y divide-slate-200 dark:divide-white/10 border-y border-slate-200 dark:border-white/10">
                  {socialLinks.map((link) => {
                    const Icon =
                      link.kind === 'github'
                        ? Github
                        : link.kind === 'linkedin'
                        ? Linkedin
                        : Mail;
                    const isExternal = link.kind !== 'email';
                    return (
                      <li key={link.kind}>
                        <a
                          href={link.href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          className="group flex min-h-[60px] items-center justify-between gap-4 py-4 transition-colors hover:text-blue-700 dark:hover:text-blue-400"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon
                              className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400 group-hover:text-blue-700 dark:group-hover:text-blue-400"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-700 dark:group-hover:text-blue-400">
                                {link.label}
                              </p>
                              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                {link.handle}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700 dark:group-hover:text-blue-400"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 dark:border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="text-sm text-slate-600 dark:text-slate-400">
            <span className="font-medium text-slate-900 dark:text-slate-200">
              {profile.fullName}
            </span>
            <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
              ·
            </span>
            <span className="font-mono-num">{currentYear}</span>
            <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-600">
              ·
            </span>
            <span>{profile.location}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:border-blue-500/50 hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 transition-colors hover:border-blue-500/50 hover:text-slate-950 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to top</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
