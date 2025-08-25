import React from 'react';
import Navigation from './Navigation';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white p-4">
      <h1 className="text-xl">Enterprise Application</h1>
      <Navigation />
    </header>
  );
};

export default Header;