import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import { useScrollThreshold } from '../hooks/useScrollThreshold';

export function Navbar() {
  const isSticky = useScrollThreshold(20);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');

  // Track active section while scrolling
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape or when resizing to desktop width
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 947) setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    if (menuOpen) setMenuOpen(false);
  };

  return (
    <header>
      <nav className={`navbar${isSticky ? ' sticky' : ''}`} aria-label="Primary navigation">
        <div className="max-width navbar-inner">
          <a href="#home" className="logo" onClick={() => handleLinkClick('home')}>
            {PROFILE.brandPrefix}
            <span>{PROFILE.brandSuffix}</span>
          </a>

          <ul id="primary-menu" className={`menu${menuOpen ? ' active' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={activeId === item.id ? 'active' : undefined}
                  aria-current={activeId === item.id ? 'true' : undefined}
                  onClick={() => handleLinkClick(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
