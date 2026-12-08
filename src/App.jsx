
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import About from './pages/About';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import Home from './pages/Home';
import HgsWuye from './pages/HgsWuye';
import HgsLifeCamp from './pages/HgsLifeCamp';
import HgsDakibiyu from './pages/HgsDakibiyu';
import Projects from './pages/Projects';
import Navbar from './components/Navbar';
import OurApproach from './pages/OurApproach';
import Services from './pages/Services';


function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/hgs-wuye" element={<HgsWuye />} />
        <Route path="/projects/hgs-life-camp" element={<HgsLifeCamp />} />
        <Route path="/projects/hgs-dakibiyu" element={<HgsDakibiyu />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/our-approach" element={<OurApproach />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
