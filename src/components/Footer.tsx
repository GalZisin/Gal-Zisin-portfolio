import { FaRegCopyright } from 'react-icons/fa';
import { PROFILE } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="max-width footer-inner">
        <p>
          Created by <a href="#about">{PROFILE.shortName}</a> |{' '}
          <FaRegCopyright aria-hidden="true" className="footer-copy-icon" /> {currentYear} All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
