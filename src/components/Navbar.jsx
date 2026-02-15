import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/history', label: 'History' },
  { to: '/players', label: 'Players' },
  { to: '/legends', label: 'Legends' },
  { to: '/stadium', label: 'Stadium' },
];

function Navbar() {
  return (
    <header className="topbar">
      <div className="brand-block">
        <span className="brand-tag">Hala Madrid</span>
        <h1>Real Madrid Club Hub</h1>
      </div>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
