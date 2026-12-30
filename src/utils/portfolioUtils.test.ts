import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_DATA } from '../data/portfolio';
import {
  filterProjects,
  getCategoryCounts,
  getInitials,
  isResumeDownloadAvailable,
  resolveInitialTheme,
  toggleThemeMode,
} from './portfolioUtils';

test('filterProjects returns all projects when category is All', () => {
  const result = filterProjects(PORTFOLIO_DATA.projects, 'All');
  assert.equal(result.length, PORTFOLIO_DATA.projects.length);
  assert.equal(result.length, 7);
});

test('filterProjects filters strictly by selected category', () => {
  const ai = filterProjects(PORTFOLIO_DATA.projects, 'AI & Data');
  assert.deepEqual(
    ai.map((p) => p.title),
    ['ScanRight', 'SmartProcure']
  );

  const javaDsa = filterProjects(PORTFOLIO_DATA.projects, 'Java & DSA');
  assert.deepEqual(
    javaDsa.map((p) => p.title),
    [
      'Social Network Graph Analyzer',
      'Smart Task Scheduler',
      'Student Management System',
    ]
  );

  const concepts = filterProjects(PORTFOLIO_DATA.projects, 'Concepts');
  assert.deepEqual(
    concepts.map((p) => p.title),
    ['CampusOrbit', 'SkillBarter']
  );
});

test('getCategoryCounts sums cleanly across non-All categories', () => {
  const counts = getCategoryCounts(
    PORTFOLIO_DATA.projects,
    PORTFOLIO_DATA.projectCategories
  );
  assert.equal(counts.All, 7);
  assert.equal(counts['AI & Data'] + counts['Java & DSA'] + counts.Concepts, 7);
});

test('getInitials generates clean placeholder initials', () => {
  assert.equal(getInitials('Bachu Bhavish Chandra Keerthan'), 'BB');
  assert.equal(getInitials('Bhavish'), 'BH');
  assert.equal(getInitials('   '), 'BB');
});

test('theme helpers resolve safely and toggle symmetrically', () => {
  assert.equal(resolveInitialTheme(null), 'dark');
  assert.equal(resolveInitialTheme(undefined), 'dark');
  assert.equal(resolveInitialTheme('unexpected'), 'dark');
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(toggleThemeMode('dark'), 'light');
  assert.equal(toggleThemeMode('light'), 'dark');
});

test('isResumeDownloadAvailable prevents broken resume buttons', () => {
  assert.equal(isResumeDownloadAvailable({ enabled: false, url: '' }), false);
  assert.equal(
    isResumeDownloadAvailable({ enabled: false, url: '/resume.pdf' }),
    false
  );
  assert.equal(isResumeDownloadAvailable({ enabled: true, url: '   ' }), false);
  assert.equal(
    isResumeDownloadAvailable({ enabled: true, url: '/resume.pdf' }),
    true
  );
});

test('portfolio data does not include unverified repo/demo URLs or broken resume state', () => {
  assert.equal(isResumeDownloadAvailable(PORTFOLIO_DATA.resume), false);
  for (const project of PORTFOLIO_DATA.projects) {
    assert.equal(project.repoUrl, undefined);
    assert.equal(project.demoUrl, undefined);
  }
});

test('certifications match requested issuers and contain no pending status text', () => {
  assert.deepEqual(
    PORTFOLIO_DATA.certifications.map((c) => ({
      title: c.title,
      issuer: c.issuer,
    })),
    [
      { title: 'Unreal Engine Game Development', issuer: 'Udemy' },
      { title: 'Java Programming', issuer: 'Udemy' },
      {
        title: 'Data Structures and Algorithms',
        issuer: 'Smart Interviews',
      },
    ]
  );

  for (const cert of PORTFOLIO_DATA.certifications) {
    assert.ok(cert.description.length > 0);
    assert.equal(/pending|to be confirmed/i.test(cert.description), false);
  }
});

test('technical skills exclude Graph Algorithms and include Game Development category while retaining project', () => {
  const programming = PORTFOLIO_DATA.skillGroups.find(
    (g) => g.id === 'programming'
  );
  assert.ok(programming);
  assert.equal(
    programming.items.some((item) => item.name === 'Graph Algorithms'),
    false
  );

  const gameDev = PORTFOLIO_DATA.skillGroups.find((g) => g.id === 'game-dev');
  assert.ok(gameDev);
  assert.equal(gameDev.title, 'Game Development');
  assert.deepEqual(
    gameDev.items.map((item) => item.name),
    [
      'Unreal Engine',
      'Blueprint Visual Scripting',
      'Game Development Fundamentals',
      'Interactive 3D Experiences',
    ]
  );

  assert.equal(
    PORTFOLIO_DATA.projects.some(
      (p) => p.title === 'Social Network Graph Analyzer'
    ),
    true
  );
});
