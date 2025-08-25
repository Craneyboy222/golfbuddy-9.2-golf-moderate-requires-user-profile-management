import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Golf Community Platform</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
};

export default Layout;