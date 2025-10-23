import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './route';
import Home from './pages/Home';
import About from './pages/About';
import PostDetails from './pages/PostDetails';

function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ All routes inside MainLayout will render in <Outlet /> */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="post/:id" element={<PostDetails />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
