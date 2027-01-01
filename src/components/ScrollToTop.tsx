import { FaAngleUp } from 'react-icons/fa';
import { useScrollThreshold } from '../hooks/useScrollThreshold';

export function ScrollToTop() {
  const visible = useScrollThreshold(450);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      className={`scroll-up-btn${visible ? ' show' : ''}`}
      onClick={handleClick}
      aria-label="Scroll back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <FaAngleUp aria-hidden="true" />
    </button>
  );
}
