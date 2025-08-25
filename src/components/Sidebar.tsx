import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4">
      <nav aria-label="Sidebar Navigation">
        <ul>
          <li><Link to="/dashboard" className="block py-2 hover:bg-gray-200">Dashboard</Link></li>
          <li><Link to="/settings" className="block py-2 hover:bg-gray-200">Settings</Link></li>
          <li><Link to="/notifications" className="block py-2 hover:bg-gray-200">Notifications</Link></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;