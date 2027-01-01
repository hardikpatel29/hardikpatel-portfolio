import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import CaseStudyModal from './components/CaseStudyModal';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Experience from './components/Experience';
import Footer from './components/Footer';
import LandingCover from './components/LandingCover';
import Navbar from './components/Navbar';
import Personal from './components/Personal';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { NAV_ITEMS, PROJECTS, type ProjectItem } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('hp-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Sync theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('hp-theme', theme);
  }, [theme]);

  // Open project from hash on initial load / hashchange
  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/);
      if (match) {
        const found = PROJECTS.find((p) => p.id === match[1]);
        setSelectedProject(found ?? null);
      } else {
        setSelectedProject(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `#project/${project.id}`);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Scroll-spy for floating navigation
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Scroll reveal for .reveal elements
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.12,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
      />

      <main>
        <LandingCover />
        <About />
        <Projects onSelectProject={openProject} />
        <Experience />
        <Skills />
        <Personal />
        <Contact />
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={closeProject}
        onSelectProject={openProject}
      />
    </>
  );
}
