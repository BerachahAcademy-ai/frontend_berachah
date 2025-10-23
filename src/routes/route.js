import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div>
      {/* ✅ Shared Navigation */}
      <nav style={{ padding: 10, background: '#eee', marginBottom: 20 }}>
        <Link to="/" style={{ marginRight: 10 }}>Home</Link>
        <Link to="/about">About</Link>
      </nav>

      {/* ✅ This is where child routes render */}
      <div style={{ padding: 20 }}>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
