import { Moon, Sun } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activeSection: string;
}

const PILL_LINKS = [
  { id: 'about', label: 'About me' },
  { id: 'work', label: 'Works' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Connect' },
];

export default function Navbar({
  theme,
  onToggleTheme,
  activeSection,
}: NavbarProps) {
  const handleNavClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="floating-nav-wrap">
      <header className="floating-nav" role="banner">
        <nav className="floating-nav__links" aria-label="Primary navigation">
          {PILL_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`floating-nav__link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <span className="floating-nav__sep" aria-hidden="true" />

        <button
          type="button"
          className="nav-theme-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </button>
      </header>
    </div>
  );
}
