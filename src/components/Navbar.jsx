import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Navbar({ owner, mode, onToggleMode, onCopyEmail }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className='site-header'>
      <div className='wrap nav'>
        <a href='#top' className='brand' onClick={handleNavClick}>
          <span className='pixel-mark' aria-hidden='true' />
          {owner}
        </a>

        <nav className='nav-desktop' aria-label='Primary'>
          <a href='#work'>Work</a>
          <a href='#approach'>Approach</a>
          <a href='#contact'>Contact</a>
          <button
            className='mode-btn'
            type='button'
            onClick={onToggleMode}
            aria-label={mode === 'night' ? 'Switch to Day Mode' : 'Switch to Night Mode'}
          >
            {mode === 'night' ? '☀ DAY MODE' : '☾ NIGHT MODE'}
          </button>
        </nav>

        <div className='nav-mobile-controls'>
          <button
            className='mode-btn'
            type='button'
            onClick={onToggleMode}
            aria-label={mode === 'night' ? 'Switch to Day Mode' : 'Switch to Night Mode'}
          >
            {mode === 'night' ? '☀ DAY' : '☾ NIGHT'}
          </button>
          <button
            className='menu-btn'
            type='button'
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className='mobile-drawer'>
          <nav className='wrap mobile-drawer-links' aria-label='Mobile'>
            <a href='#work' onClick={handleNavClick}>
              01 // Work
            </a>
            <a href='#approach' onClick={handleNavClick}>
              02 // Approach
            </a>
            <a href='#contact' onClick={handleNavClick}>
              03 // Contact
            </a>
            <button
              type='button'
              className='btn-s'
              onClick={() => {
                onCopyEmail();
                setMenuOpen(false);
              }}
            >
              Copy Email
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
