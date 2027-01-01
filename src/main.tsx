import { Component, StrictMode, useEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import DarkLensStudy from './darklens/DarkLensStudy';
import ExperienceExhibition from './experience/ExperienceExhibition';
import WindowsPhoneStudy from './windows-phone/WindowsPhoneStudy';
import './windows-phone/wp.css';

declare global {
  interface Window {
    openWindowsPhoneStudy?: () => void;
    closeWindowsPhoneStudy?: () => void;
    openDarkLensStudy?: () => void;
    closeDarkLensStudy?: () => void;
  }
}

class SectionErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: '48px 24px', color: '#fff', background: '#000' }}>
          <p style={{ fontWeight: 700 }}>Experience section failed to render:</p>
          <pre style={{ fontSize: 12, opacity: 0.75 }}>{this.state.error.message}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

function CaseStudyHost() {
  const [wpOpen, setWpOpen] = useState(
    () => window.location.hash === '#case-study/windows-phone'
  );
  const [dlOpen, setDlOpen] = useState(
    () => window.location.hash === '#case-study/darklens'
  );

  useEffect(() => {
    window.openWindowsPhoneStudy = () => {
      setDlOpen(false);
      setWpOpen(true);
      if (window.location.hash !== '#case-study/windows-phone') {
        window.history.pushState({ modal: 'wp' }, '', '#case-study/windows-phone');
      }
    };
    window.closeWindowsPhoneStudy = () => {
      setWpOpen(false);
      if (window.location.hash === '#case-study/windows-phone') {
        window.history.back();
      }
    };
    window.openDarkLensStudy = () => {
      setWpOpen(false);
      setDlOpen(true);
      if (window.location.hash !== '#case-study/darklens') {
        window.history.pushState({ modal: 'dl' }, '', '#case-study/darklens');
      }
    };
    window.closeDarkLensStudy = () => {
      setDlOpen(false);
      if (window.location.hash === '#case-study/darklens') {
        window.history.back();
      }
    };

    const onPop = () => {
      setWpOpen(window.location.hash === '#case-study/windows-phone');
      setDlOpen(window.location.hash === '#case-study/darklens');
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      delete window.openWindowsPhoneStudy;
      delete window.closeWindowsPhoneStudy;
      delete window.openDarkLensStudy;
      delete window.closeDarkLensStudy;
    };
  }, []);

  const closeWp = () => {
    setWpOpen(false);
    if (window.location.hash === '#case-study/windows-phone') {
      window.history.back();
    }
  };

  const closeDl = () => {
    setDlOpen(false);
    if (window.location.hash === '#case-study/darklens') {
      window.history.back();
    }
  };

  return (
    <>
      <WindowsPhoneStudy open={wpOpen} onClose={closeWp} />
      <DarkLensStudy open={dlOpen} onClose={closeDl} />
    </>
  );
}

const wpRootEl = document.getElementById('wp-root');
if (wpRootEl) {
  createRoot(wpRootEl).render(
    <StrictMode>
      <CaseStudyHost />
    </StrictMode>
  );
}

const expRootEl = document.getElementById('exp-root');
if (expRootEl) {
  createRoot(expRootEl).render(
    <StrictMode>
      <SectionErrorBoundary>
        <ExperienceExhibition />
      </SectionErrorBoundary>
    </StrictMode>
  );
}
