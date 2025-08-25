import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation">
      <ul className="flex space-x-4">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/profile" className="hover:underline">Profile</Link></li>
        <li><Link to="/events" className="hover:underline">Events</Link></li>
        <li><Link to="/forums" className="hover:underline">Forums</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;