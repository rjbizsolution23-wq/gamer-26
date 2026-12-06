import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/learning">Learning</Link></li>
          <li><Link to="/tools">Tools</Link></li>
          <li><Link to="/minigame">Mini-Game</Link></li>
          <li><Link to="/community">Community</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
