import { MotionConfig } from 'framer-motion';
import { AboutEducation } from './components/AboutEducation';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#F5F7FC] text-[#0B1120] dark:bg-[#080B14] dark:text-[#EEF2FF] transition-colors duration-200">
        {/* Subtle animated ambient navy/blue/violet backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="ambient-orb-one absolute -top-36 right-[-8%] h-[540px] w-[540px] rounded-full bg-blue-500/10 dark:bg-blue-600/12 blur-[130px]" />
          <div className="ambient-orb-two absolute top-[38%] left-[-12%] h-[480px] w-[480px] rounded-full bg-violet-500/8 dark:bg-violet-600/11 blur-[130px]" />
          <div className="absolute bottom-[-18%] right-[18%] h-[420px] w-[420px] rounded-full bg-blue-500/6 dark:bg-blue-500/8 blur-[120px]" />
        </div>

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <div className="relative z-10">
          <Navbar theme={theme} onToggleTheme={toggleTheme} />

          <main id="main-content">
            <Hero theme={theme} onToggleTheme={toggleTheme} />
            <AboutEducation />
            <SkillsSection />
            <ProjectsSection />
            <AchievementsSection />
          </main>

          <ContactFooter theme={theme} onToggleTheme={toggleTheme} />
        </div>
      </div>
    </MotionConfig>
  );
}
